const { PrismaClient } = require('@prisma/client');
const { essay_submissions } = require('../../config/prismaClient');
const prisma = new PrismaClient();

const insertEssayData = async(Essaydata)=>{
    return await prisma.essays.create({
        data: Essaydata,
    })
}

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


const fetchOverViewDetails = async(essayid)=>{
  let totalsubmission =  await prisma.essays.findUnique({
        where : {
            id : essayid
        },
        include: {
          _count: {
            select: { essay_submissions: true },
    },
  },
 })

 let SubmisionsCompleted = await prisma.essays.findUnique({
        where : {
            id : essayid
        },
        include: {
            _count:{
                select: { 
                    essay_submissions: {where : {submission_status : 'COMPLETE'}}
                },
            }
        }
 })


 let SubmisionsPending = await prisma.essays.findUnique({
        where : {
            id : essayid
        },
        include: {
            _count:{
                select: { 
                    essay_submissions: {where : {submission_status : 'PENDING'}}
                },
            }
        }
 })


 let SubmisionsNotattempted = await prisma.essays.findUnique({
        where : {
            id : essayid
        },
        include: {
            _count:{
                select: { 
                    essay_submissions: {where : {submission_status : 'NOTATTEMPTED'}}
                },
            }
        }
 })

let overViewdetails = {totalsubmission, SubmisionsCompleted, SubmisionsPending, SubmisionsNotattempted}; 
 return overViewdetails;
}


const fetchScores = async(essayid)=>{
    return await prisma.essay_submissions.findMany({
        where : {
            essay_id : essayid
        },
        select : {
            id : true,
            score : true,
            grading_status: true,
            time_spent: true,
            word_count : true,
            submittedAt: true,
        },
        include : {
            student :{
                select :{
                    first_name: true,
                    last_name : true,
                    email : true,
                    image : true
                }
            }
        }
    })
}


const fetchSubmissions = async(essayid)=>{
let submissions = await prisma.essay_submissions.findMany({
        where : {
            essay_id : essayid
        },
        select : {
            score : true,
            time_spent: true,
            word_count : true,
            submittedAt: true,
            submission_status: true,
        },
        include : {
            student :{
                select :{
                    first_name: true,
                    last_name : true,
                    email : true,
                    image: true
                }
            }
        }
    })

 let totalEnrolled = await prisma.essay_submissions.count({
    where : {
        essay_id : essayid
    }
 })  

 let StatusComplete = await prisma.essay_submissions.count({
    where : {
        AND : [
            {essay_id : essayid},
            {submission_status : 'COMPLETE'}
        ]
    }
 })

 let StatusNotAttempted = await prisma.essay_submissions.count({
    where : {
        AND : [
            {essay_id : essayid},
            {submission_status : 'NOTATTEMPTED'}
        ]
    }
 })


 let submissionStatus = {totalEnrolled,StatusComplete, StatusNotAttempted }

 let submissionData = { submissions, submissionStatus};
 return submissionData;
}


const fetchSubmittedEssay = async(Submissionid)=>{
    return await prisma.essay_submissions.findUnique({
        where : {
            id : Submissionid
        }
    })
}

const StoreGrades = async(submissionid, score, feedback)=>{
    return await prisma.essay_submissions.update({
        where: {
            id : submissionid,
        },
        data: {
            score: score,
            feedback: feedback
        },
    })
}

module.exports = {insertEssayData ,fetchAllEssay, fetchEssay, fetchOverViewDetails, fetchScores, fetchSubmissions , fetchSubmittedEssay, StoreGrades};
