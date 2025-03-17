const db = require('../config/db');

const createOTP = async (email) => {
  const otp = Math.floor(100000 + Math.random() * 900009).toString();
  const expires_at = new Date(Date.now() + 5 * 60 * 1000);
  const query = `
   INSERT INTO otps (email, otp, expires_at) 
   VALUES ($1, $2, $3)
   RETURNING *;
  `
  const values = [email, otp, expires_at]
  try{
    const result = await db.query(query, values);
    const data = result.rows[0] || null;
    console.log(data, 'OTP CREATED AND ITS RESULT')
    return result.rows[0];
  }
  catch(error){
    throw new Error(`Error creating OTP: ${error.message}`);
  }
}

const findOTP = async (email, otp) => {
  const query = `
    SELECT * FROM otps WHERE email = $1 AND otp = $2
  `
  const values = [email, otp];

  try{
     const result = await db.query(query, values);
     const data = result.rows[0] || null;
     return data;
  }
  catch(error){
    throw new Error(`Error finding OTP: ${error.message}`);
  }
}

const deleteOTP = async (email, otp) => {
 const query = `
   DELETE FROM otps WHERE email = $1 AND otp = $2
  `
  const values = [email, otp];
  try{
    await db.query(query, values);
    return;
  } 
  catch(error){
    throw new Error(`Error deleting OTP: ${error.message}`);
  }
}


module.exports = { createOTP, findOTP, deleteOTP};