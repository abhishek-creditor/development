const mongoose = require('mongoose');

const connection = async () => {
    try{
     await mongoose.connect(process.env.MONGO_URI)
        console.log(`Connected to db`)
    }
    catch(err){
        console.log(`Err connecting to db : `, err)
    }
}

module.exports = connection;