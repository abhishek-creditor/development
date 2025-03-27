const bcrypt = require("bcryptjs");
const prisma = require("../config/prismaClient");
const { authproviders } = require("@prisma/client");


const createUser = async({ first_name, last_name, email, password, phone = null, gender = null, auth_provider = 'local', provider_id = null, image = '', dob = new Date() }) => {
  try {
    const passwordValue = auth_provider === "google" ? null : password;

    const user = await prisma.users.create({
      data: {
        first_name,
        last_name,
        email,
        password: passwordValue,
        phone,
        gender,
        auth_provider,
        provider_id,  
        image,
        dob,
      },
      select: {id: true, first_name: true, email: true, auth_provider: true, provider_id: true, created_at: true, updated_at: true }
    });

    return user;
  } catch (err) {
    console.error(`Error creating user: ${err.message}`);
    throw new Error(`Error creating user: ${err.message}`);
  }
};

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
   
    return await prisma.users.update({
      where: {id: userId},
      data: {
        ...updates,
        updated_at: new Date(),
      },
      select: {id: true, first_name: true, last_name: true, phone: true, gender: true, updated_at: true},
    });
  } catch (error) {
    throw new Error(`Error on updating proflie : ${error.message}`);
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
  updateUserEmail,
};
