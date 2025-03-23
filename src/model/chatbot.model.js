const prisma = require('../config/prismaClient');

// Create a new section
const createSection = async (name) => {
    try {
        const section = await prisma.section.create({
            data: { name },
        });
        console.log("Section created:", section);
        return section;
    } catch (err) {
        throw new Error(`Error creating section: ${err.message}`);
    }
};

// Fetch all sections
const getAllSections = async () => {
    try {
        const sections = await prisma.section.findMany({
            orderBy: { created_at: 'desc' },
        });
        console.log("Sections:", sections);
        return sections;
    } catch (err) {
        throw new Error(`Error fetching sections: ${err.message}`);
    }
};


const createQuestion = async (section_id, question, response) => {
    try {
        const newQuestion = await prisma.question.create({
            data: {
                section_id,
                question,
                response
            }
        });
        return newQuestion;
    } catch (err) {
        throw new Error(`Error creating question: ${err.message}`);
    }
};


const getQuestionsBySection = async (section_id) => {
    try {
        const questions = await prisma.question.findMany({
            where: { section_id },
            orderBy: { created_at: 'desc' }
        });
        return questions;
    } catch (err) {
        throw new Error(`Error fetching questions: ${err.message}`);
    }
};


const getQuestionResponse = async (question_id) => {
    try {
        const question = await prisma.question.findUnique({
            where: { id: question_id },
            select: { response: true }
        });
        return question;
    } catch (err) {
        throw new Error(`Error fetching response: ${err.message}`);
    }
};



module.exports = {createSection, getAllSections, createQuestion, getQuestionsBySection, getQuestionResponse};