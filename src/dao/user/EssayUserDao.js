const prisma = require("../../config/prismaClient");

const fetchAllEssay = async(moduleid)=>{
    return await prisma.essays.findMany({
        where : {
            module_id : moduleid,
        }
    })
}


const fetchEssay = async(essayid)=>{
    return await prisma.essays.findUnique({
        where : {
            id : essayid,
        }
    })
}


const fetchEssayTopic = async(essayid)=>{
    return await prisma.essays.findUnique({
        where : {
            id : essayid,
        },
        select : {
            essay_topic : true,
        }
    })
}

const storeEssaySubmission = async(essayid, text , userid)=>{
        return await prisma.essay_submissions.create({
            data : {
                essay_id : essayid,
                student_id: userid,
                text : text,
                submission_status: 'COMPLETE',
            }
        })
}


module.exports = { fetchAllEssay, fetchEssay, fetchEssayTopic, storeEssaySubmission };