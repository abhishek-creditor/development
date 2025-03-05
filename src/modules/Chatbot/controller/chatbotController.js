const Question = require('../../../model/questionsModel')
const UserContact = require('../../../model/usercontactSchema')
const { sendContactEmail } = require('../function/function')

const createQuestion = async (req,res) => {
    try{
        const { question, answer} = req.body;

        const newQuestion = new Question({question, answer});
        await newQuestion.save();
        console.log('New question added', newQuestion);
        res.status(200).json({msg: "New Question added"});
    }
    catch(err){
        console.log(`Error getting on creating question: ${err.message}`)
    }
}


const getQuestion = async (req, res) => {
    try{
        const {id} = req.params;
        const question = await Question.findOne({_id: id})
        if(!question) return res.status(404).json({msg: "No Question found"});

        res.status(200).json({question})
    }
    catch(err){
        console.log(`Error on fetching a question ${err.message}`)
    }
}

const contactDetail = async (req, res) => {
    try{
      const {name, email, phone, message} = req.body;

      const newContact = new UserContact({name, email, phone, message})

      await newContact.save();

      await sendContactEmail({name, email, phone, message})

      res.status(200).json({msg: "User contact details saved and email sent", newContact})
    }
    catch(err){
        console.log(`Error on adding user contact detail controller : ${err.message}`)
        res.status(500).json({ERROR: err.message})
    }
}


module.exports = { createQuestion, getQuestion, contactDetail}