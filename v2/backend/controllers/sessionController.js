const pool = require('../db');


exports.createSession =async(req,res)=>{
    const { username, Role, experience } = req.body;
    
    if(!username || !Role || !experience){
        return res.status(400).json({error: "Please fill all the details"});
    }

    try{
        // const existingUser = await pool.query(
        //     'SELECT * FROM session WHERE user_name = $1'
        //     [username]
        // );

        // if(existingUser.rows.length > 0){
        //     return res.status(400).json({message:"User already exists" , sessionID: existingUser.rows[0]._id});
        // };

        const result = await pool.query(
            'INSERT into sessions (user_name, role, experience) VALUES ($1, $2, $3) RETURNING *',
            [username, Role, experience]
        );
        const sessionID  = result.rows[0].id;
        res.status(201).json({ sessionID, username, Role, experience });
  } catch (err) {
    console.error('Error inserting session:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

