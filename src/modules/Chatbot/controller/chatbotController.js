const Question = require('../../../model/questionsModel')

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


module.exports = { createQuestion, getQuestion }