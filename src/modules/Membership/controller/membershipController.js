const MembershipModel = require('../../../model/membershipModel');

const CreateMembership = async (req, res) => {
    try{
     const {user_id, start_date, end_date} = req.body;
     const membership = new MembershipModel({user_id, start_date, end_date})
     await membership.save()

     return res.status(200).json({msg: 'New Membership created', membership})

    }
    catch(error) {
        console.log(`Error on creating membershipt ${error.message}`)
        return res.status(500).json({ERROR: error.message})
    }
}

module.exports = { CreateMembership }