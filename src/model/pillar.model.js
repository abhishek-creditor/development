const prisma = require('../config/prismaClient');

const createPillar = async ({name, description, price, duration_months}) => {
    try{
       const pillar = await prisma.pillars.create({
        data: {
            name,
            description,
            price,
            duration_months
        }
       })
       return pillar;
    }
    catch(error){
        console.log(`Error creating pillar : ${error}`)
        throw new Error(`Error creating pillra : ${error}`)
    }
}

const getAllPillars = async () => {
    try{
     const pillars = await prisma.pillars.findMany({
        orderBy: {
            created_at: 'desc'
        },
        select: {
            id: true,
            name: true,
            description: true,
            price: true,
            duration_months: true,
            created_at: true,
            updated_at: true
        }
     })
     return pillars;
    }
    catch(err) {
        console.log(`Error getting all pillars : ${err}`)
        throw new Error(`Error getting all pillars : ${err}`)
    }
}

const getPillarById = async (pillarId) => {
    try{
     const pillar = await prisma.pillars.findUnique({
        where: {
            id: pillarId
        },
        select: {
            id: true,
            name: true,
            description: true,
            price: true,
            duration_months: true,
            created_at: true,
            updated_at: true
        }
     })
     if(!pillar) {
        throw new Error(`Pillar with id ${pillarId} not found`);
     }

     return pillar;
    }
    catch(err){
        console.log(`Error getting pillar by id : ${err}`)
        throw new Error(`Error getting pillar by id : ${err}`)
    }
}

const updatePillar = async (pillarId, data) => {
    try{
     const pillar = await prisma.pillars.update({
        where: {id: pillarId},
        data: {
            name: data.name,
            description: data.description,
            price: data.price,
            duration_months: data.duration_months,
        },
     });
     return pillar;
    }
    catch(err){
        console.log(`Error updating pillar : ${err}`)
        throw new Error(`Error updating pillar : ${err}`)
    }
}


module.exports = {
    createPillar,
    getAllPillars,
    getPillarById,
    updatePillar
}