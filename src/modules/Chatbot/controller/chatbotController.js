const Question = require('../../../model/chatbot.model')
const UserContact = require('../../../model/usercontactSchema')
const { sendContactEmail } = require('../function/function')
const {createSection, getAllSections, createQuestion, getQuestionsBySection, getQuestionResponse} = require('../../../model/chatbot.model');


// All sections controllers ----->>>


const createSectionsController = async (req, res) => {
    try{
        const {name} = req.body;
    
    const section = await createSection(name)

     return res.status(200).json({msg: 'section created successfully', section})

    }
    catch(err){
        return res.status(500).json(`Error on creating section controller: ${err.message}`)
    }
}


const getAllSectionsController = async (req, res) => {
    try{

        const sections = await getAllSections()
        return res.status(200).json({sections})
    }
    catch(err){
        return res.status(500).json(`Error on getting sections controller: ${err.message}`)
    }
}


// Section controllers Ended --------->>>>


// Questions and Responses Controllers start point ------------>>>>>>>

const createQuestionController = async (req, res) => {
    try {
        let { section_id, question, response } = req.body;

        section_id = parseInt(section_id);

        const newQuestion = await createQuestion(section_id, question, response);

        return res.status(201).json({ msg: "Question created successfully", question: newQuestion });
    } catch (err) {
        return res.status(500).json({ error: `Error creating question: ${err.message}` });
    }
};



const getQuestionsBySectionController = async (req, res) => {
    try {
        let { section_id } = req.params;

        section_id = parseInt(section_id);
        
        const questions = await getQuestionsBySection(parseInt(section_id));

        return res.status(200).json({ questions });
    } catch (err) {
        return res.status(500).json({ error: `Error fetching questions: ${err.message}` });
    }
};


const getQuestionResponseController = async (req, res) => {
    try {
        const { question_id } = req.params;

        const question = await getQuestionResponse(parseInt(question_id));

        if (!question) {
            return res.status(404).json({ error: "Question not found" });
        }

        return res.status(200).json({ response: question.response });
    } catch (err) {
        return res.status(500).json({ error: `Error fetching response: ${err.message}` });
    }
};


const SendcontactDetail = async (req, res) => {
    try{
   const {first_name, last_name, phone, email, message} = req.body;

    await sendContactEmail({first_name, last_name, phone, email, message})

    return res.status(200).json({msg: "Contact detail sent success"})
    }
    catch(err){
        return res.status(500).json({msg: `Error sending contact details`, "Err": err.message})
    }
}

// Quesitons and responses controller ended --------------->>>>>>>>>>>

module.exports = { createSectionsController, getAllSectionsController, createQuestionController, getQuestionsBySectionController, getQuestionResponseController, SendcontactDetail }