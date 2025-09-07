const pool = require('../db');

exports.saveQAPair = async (sessionId, question = null, answer = null) => {
    try {
        let questionId = null;
        if (question) {
            const qRes = await pool.query(
                'INSERT INTO questions (session_id, question_text) VALUES ($1, $2) RETURNING id',
                [sessionId, question]
            );
            questionId = qRes.rows[0].id;
        }
        if (answer) {
            await pool.query(
                'INSERT INTO answers ( question_id,session_id, answer_text) VALUES ($1, $2, $3) RETURNING id',
                [questionId,sessionId,answer]
            );
        }
        return { questionId };
    } catch (err) {
        console.error('Error saving Q&A pair:', err);
    }
};
