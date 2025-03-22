const db = require("../config/db");
const bcrypt = require("bcryptjs");
const prisma = require("../config/prismaClient");
const { authproviders } = require("@prisma/client");

<<<<<<< Updated upstream
const createUser = async ({ first_name, last_name, email, password, phone = null, gender = null, authProvider = "local", providerId = null }) => {
  const query = `
    INSERT INTO users (first_name, last_name, email, password, phone, gender, auth_provider, provider_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING id, first_name, email, auth_provider, created_at, updated_at;
  `;
=======
// const createUser = async ({ first_name, last_name, email, password, phone = null, gender = null, authProvider = "local", providerId = null, image = '' }) => {
//   const query = `
//     INSERT INTO users (first_name, last_name, email, password, phone, gender, auth_provider, provider_id, image)
//     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
//     RETURNING id, first_name, email, auth_provider, created_at, updated_at;
//   `;
>>>>>>> Stashed changes

  // const passwordValue = authProvider === "google" ? null : password;

<<<<<<< Updated upstream
  const values = [first_name, last_name, email, passwordValue, phone, gender, authProvider, providerId];
=======
//   const values = [first_name, last_name, email, passwordValue, phone, gender, authProvider, providerId, image];
>>>>>>> Stashed changes

//   try {
//     const result = await db.query(query, values);
//     return result.rows[0];
//   } catch (error) {
//     if (error.code === "23505") {
//       throw new Error("Email already exists. Please log in instead.");
//     }
//     throw new Error(`Error creating user: ${error.message}`);
//   }
// };


const createUser = async({first_name, last_name, email, password, phone = null, gender = null, authProvider = 'local', providerId = null, image = ''}) => {
  try{
    const passwordValue = authProvider === "google" ? null : password;

    const user = await prisma.users.create({
      data: {
        first_name,
        last_name,
        email,
        password: passwordValue,
        phone,
        gender,
        auth_provider: authproviders,
        provider_id: providerId,
        image
      },
      select: {id: true, first_name: true, email: true, auth_provider: true, created_at: true, updated_at: true}
    });

    return user;
  }
  catch(err){
    if(err.code === 'P2002') {
      throw new Error("Email already exists. Please log in instead.");
    }
    throw new Error(`Error creating user: ${err.message}`)
  }
};


// const findUserById = async (id) => {
//   const query = `SELECT * FROM users WHERE id = $1;`;
//   const values = [id];
//   try {
//     const result = await db.query(query, values);
//     return result.rows[0] || null;
//   } catch (error) {
//     throw new Error(`Error finding user by email: ${error.message}`);
//   }
// };

const findUserById = async (id) => {
  try{
    const IntID = parseInt(id, 10)
    return await prisma.users.findUnique({
      where: {id: IntID},
    });
  }
  catch(err){
    throw new Error(`Error finding user by ID : ${err.message}`)
  }
}


const findByEmail = async (email) => {
  try {
    return await prisma.users.findUnique({
      where: {email},
    })
  } catch (error) {
    throw new Error(`Error finding user by email: ${error.message}`);
  }
};

const updateUserProfileFunc = async (updates, userId) => {
  try {
    if (!Object.keys(updates).length) {
      throw new Error("No fields provided for update.");
    }
<<<<<<< Updated upstream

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
=======
   
    return await prisma.users.update({
      where: {id: userId},
      data: {
        ...updates,
        updated_at: new Date(),
      },
      select: {id: true, first_name: true, last_name: true, phone: true, gender: true, updated_at: true},
    });
>>>>>>> Stashed changes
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
  try {
    return await prisma.users.update({
      where: {email},
      data: {password: hashedPassword}
    })
  } catch (error) {
    throw new Error(`Error updating password: ${error.message}`);
  }
};

const updateUserEmail = async (userId, email) => {
  try {
    return await prisma.users.update({
      where: {userId},
      data: {email}
    })
  } catch (error) {
    throw new Error(`Error on updating user email : ${error.messagee}`);
  }
};

const checkEmailOrPhone = async (email, phone) => {
  try {
   return await prisma.users.findFirst({
    where: {
      OR: [{email}, {phone}],
    },
   });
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
