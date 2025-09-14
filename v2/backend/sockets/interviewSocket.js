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
        const trimmed = chunk.trim();
        if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
          try {
            const data = JSON.parse(trimmed);
            if (data.response) {
              aiResponse += data.response;
              socket.emit("botToken", { token: data.response });
            }
          } catch (err) {
            console.error("Error parsing LLM chunk:", err);
          }
        } else {
          // Optionally ignore or log non-JSON chunks here
          // console.log("Non-JSON chunk ignored:", trimmed);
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

  socket.on("userMessage", async ({ sessionId, message, role }) => {
    console.log(`userMessage received: sessionId=${sessionId}, message=${message}`);

    try {
      await saveQAPair(sessionId, null, message);
      await saveToChroma(sessionId, message, "answer");

      const history = await getHistoryFromChroma(sessionId);

      const prompt = `
        Interview context:
        ${history}

        Here is the candidate's previous reply:
        "${message}"

        Evaluate their answer as an experienced interviewer for the "${role}" position:
        - Praise their strengths.
        - Highlight any inaccuracies, misunderstandings, or missing points.
        - Offer constructive, specific feedback, as if speaking to the candidate personally.

        After your evaluation, on a new line, clearly state the next interview question as a separate message. Format it like this:

        Next question: [Write the next relevant interview question here]
      `;

      let aiResponse = "";
      for await (const token of getLLMResponseStream(prompt)) {
        const trimmed = token.trim();
        if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
          try {
            const data = JSON.parse(trimmed);
            if (data.response) {
              aiResponse += data.response;
              socket.emit("botToken", { token: data.response });
            }
          } catch (err) {
            console.error("Error parsing LLM chunk:", err);
          }
        } else {
          // Optionally ignore or log non-JSON tokens here
          // console.log("Non-JSON token ignored:", trimmed);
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
