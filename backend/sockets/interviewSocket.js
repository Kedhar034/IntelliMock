const { getLLMResponseStream } = require("../ollama/ollama");
const { saveQAPair } = require("../controllers/QuestionDb");
const { saveToChroma, getHistoryFromChroma } = require("../vector/chromaClient");

module.exports = (socket, io) => {
  console.log(`Socket connected: ${socket.id}`);

  socket.on("joinSession", async ({ sessionId, username, role }) => {
    console.log(`joinSession received: sessionId=${sessionId}, username=${username}, role=${role}`);
    socket.join(sessionId);

    socket.emit("botMessage", { sender: "AI", text: `Hi ${username}, welcome to your ${role} interview.` });

    const firstPrompt = `You are an expert interviewer for the role of "${role}". Start the interview by asking a relevant, challenging question.`;

    let aiResponse = "";
    try {
      for await (const chunk of getLLMResponseStream(firstPrompt)) {
        try{
            const data = JSON.parse(chunk);
            if(data.response){
                aiResponse += data.response;
                socket.emit("botToken", { token: data.response });
            }
        }
        catch(err){
            console.error("Error parsing LLM chunk:", err);
        }
      }
      socket.emit("botMessage", { sender: "AI", text: aiResponse });
      console.log(`First prompt sent fully: ${aiResponse}`);

      await saveQAPair(sessionId, aiResponse, null);
      await saveToChroma(sessionId, aiResponse, "question");
    } catch (error) {
      console.error("Error during joinSession LLM stream:", error);
      socket.emit("botMessage", { sender: "AI", text: "An error occurred generating question." });
    }
  });

  socket.on("userMessage", async ({ sessionId, message }) => {
    console.log(`userMessage received: sessionId=${sessionId}, message=${message}`);

    try {
      await saveQAPair(sessionId, null, message);
      await saveToChroma(sessionId, message, "answer");

      const history = await getHistoryFromChroma(sessionId);

      const prompt = `
        Interview context:
        ${history}

        Candidate's reply: ${message}

        Evaluate the reply, provide feedback if needed, and then ask the next interview question on the role.

        `;

      let aiResponse = "";
      for await (const token of getLLMResponseStream(prompt)) {
        try{
            const data = JSON.parse(token);
            if(data.response){
                aiResponse += data.response;
                socket.emit("botToken", { token: data.response });
            }
        }
        catch(err){
            console.error("Error parsing LLM chunk:", err);
        }
      }
      socket.emit("botMessage", { sender: "AI", text: aiResponse });
      console.log(`AI response sent fully: ${aiResponse}`);

      await saveQAPair(sessionId, aiResponse, null);
      await saveToChroma(sessionId, aiResponse, "question");
    } catch (error) {
      console.error("Error during userMessage LLM stream:", error);
      socket.emit("botMessage", { sender: "AI", text: "An error occurred processing your message." });
    }
  });

  socket.on("disconnect", (reason) => {
    console.log(`Socket disconnected: ${socket.id} reason: ${reason}`);
  });
};
