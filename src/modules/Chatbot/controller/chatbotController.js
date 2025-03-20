const Question = require('../../../model/questionsModel')
const UserContact = require('../../../model/usercontactSchema')
const { sendContactEmail } = require('../function/function')

const createQuestion = async (req, res) => {
    try {
        const { section, question, answer } = req.body;

        const newQuestion = new Question({ section, question, answer });
        await newQuestion.save();
        console.log(`New question added under ${newQuestion.section} section`, newQuestion);
        res.status(200).json({ msg: `New question added under ${newQuestion.section} section` });
    }
    catch (err) {
        console.log(`Error getting on creating question: ${err.message}`)
        return res.status(`Error getting on creating question : ${err.message}`)
    }
}


const getQuestions = async (req, res) => {
    try {
        const { section } = req.params;
        console.log(section);
        
        const question = await Question.find({section})
        if (!question) return res.status(404).json({ msg: "No Question found" });

        res.status(200).json({ question })
    }
    catch (err) {
        console.log(`Error on fetching a question ${err.message}`)
        return res.status(500).json(`Error on fetching a question : ${err.message}`)
    }
}

const contactDetail = async (req, res) => {
    try {
        const { first_name, last_name, email, phone, message } = req.body;

        const newContact = new UserContact({ first_name, last_name, email, phone, message })

        await newContact.save();

        await sendContactEmail({ first_name, last_name, email, phone, message })

        res.status(200).json({ msg: "User contact details saved and email sent", newContact })
    }
    catch (err) {
        console.log(`Error on adding user contact detail controller : ${err.message}`)
        res.status(500).json({ ERROR: err.message })
    }
}


module.exports = { createQuestion, getQuestions, contactDetail }