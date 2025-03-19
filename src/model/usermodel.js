const db = require("../config/db");
const bcrypt = require("bcryptjs");

const createUser = async ({ first_name, last_name, email, password, phone = null, gender = null, authProvider = "local", providerId = null }) => {
  const query = `
    INSERT INTO users (first_name, last_name, email, password, phone, gender, auth_provider, provider_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING id, first_name, email, auth_provider, created_at, updated_at;
  `;

  const passwordValue = authProvider === "google" ? null : password;

  const values = [first_name, last_name, email, passwordValue, phone, gender, authProvider, providerId];

  try {
    const result = await db.query(query, values);
    return result.rows[0];
  } catch (error) {
    if (error.code === "23505") {
      throw new Error("Email already exists. Please log in instead.");
    }
    throw new Error(`Error creating user: ${error.message}`);
  }
};

const findUserById = async (id) => {
  const query = `SELECT * FROM users WHERE id = $1;`;
  const values = [id];
  try {
    const result = await db.query(query, values);
    return result.rows[0] || null;
  } catch (error) {
    s;
    throw new Error(`Error finding user by email: ${error.message}`);
  }
};

const findByEmail = async (email) => {
  const query = `SELECT * FROM users WHERE email = $1;`;
  const values = [email];
  try {
    const result = await db.query(query, values);
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Error finding user by email: ${error.message}`);
  }
};

const updateUserProfileFunc = async (updates, userId) => {
  try {
    if (!Object.keys(updates).length) {
      throw new Error("No fields provided for update.");
    }

    const fields = Object.keys(updates);
    const values = Object.values(updates);

    // Constructing the SET clause dynamically
    const setClause = fields
      .map((field, index) => `${field} = $${index + 1}`)
      .join(", ");

    // Adding userId as the last parameter
    values.push(userId);

    const query = `
      UPDATE users 
      SET ${setClause}, updated_at = NOW() 
      WHERE id = $${values.length}
      RETURNING id, name, phone, gender, updated_at;
  `;

    const result = await db.query(query, values);
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Error on updating proflie : ${error.message}`);
  }
};

const updateUserProfilePicFunc = async (userId, image_url) => {
  try {
    const query = `
     UPDATE users
     SET image = $1
     WHERE id = $2
    `;
    const values = [image_url, userId];

    await db.query(query, values);
    return;
  } catch (error) {
    throw new Error(`Error on updating proflie pic : ${error.message}`);
  }
};

const updatePassword = async (email, password) => {
  const hashedPassword = await bcrypt.hash(password, 10);

  const query = `
    UPDATE users
    SET password = $1
    WHERE email = $2
    RETURNING *;
  `;
  const values = [hashedPassword, email];
  console.log(values, "VALUES");

  try {
    const result = await db.query(query, values);
    console.log(result.rows, "RESULT ROWS");
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Error updating password: ${error.message}`);
  }
};

const updateUserEmail = async (userId, email) => {
  try {
    const query = `
      UPDATE users
      SET email = $1
      WHERE id = $2 
    `;
    const values = [email, userId];
    const result = await db.query(query, values);
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Error on updating user email : ${error.messagee}`);
  }
};

const checkEmailOrPhone = async (email, phone) => {
  const query = `
    SELECT * FROM users WHERE email = $1 OR phone = $2;
  `;
  const values = [email, phone];
  try {
    const result = await db.query(query, values);
    const data = result.rows[0] || null;
    console.log(data, "DATA");
    return data;
  } catch (error) {
    throw new Error(`Error finding user by email or phone: ${error.message}`);
  }
};

module.exports = {
  createUser,
  findByEmail,
  findUserById,
  updatePassword,
  checkEmailOrPhone,
  updateUserProfileFunc,
  updateUserProfilePicFunc,
  updateUserEmail,
};
