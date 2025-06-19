const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createassignment = async (AssignmentData)=>{
       return await prisma.Assignment.create({
           data : AssignmentData,
        })
}

module.exports = {createassignment};