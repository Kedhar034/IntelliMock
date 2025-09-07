const axios = require("axios");

async function* getLLMResponseStream(prompt) {
  try {
    const response = await axios({
      method: 'POST',
      url: 'http://localhost:11434/api/generate',
      data: { model: "llama3.2:latest", prompt, stream: true },
      responseType: 'stream'
    });

    for await (const chunk of response.data) {
      // Assuming stream sends tokens; adjust parsing as per API docs
      const token = chunk.toString();
      yield token;
    }
  } catch (err) {
    console.error("Ollama stream error:", err);
    yield " [Error streaming response]";
  }
}

module.exports = { getLLMResponseStream };
