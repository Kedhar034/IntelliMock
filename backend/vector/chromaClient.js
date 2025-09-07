const { ChromaClient } = require('chromadb');

const client = new ChromaClient({path : 'http://localhost:5000'});

const saveToChroma = async (sessionId, text, type) => {
    const collection = await client.getOrCreateCollection({ name: sessionId });
    await collection.add({
        ids: [Date.now().toString()],
        documents: [text],
        metadatas: [{ type }],
    });
};

const getHistoryFromChroma = async (sessionId, N = 5) => {
    const collection = await client.getOrCreateCollection({ name: sessionId });
    const results = await collection.get({
        limit: N,
        order: 'desc',
    });
    return results.documents ? results.documents.join('\n') : '';
};

module.exports = { saveToChroma, getHistoryFromChroma };
