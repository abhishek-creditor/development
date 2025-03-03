const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    start_date: {
        type: Date,
        required: true
    },
    end_date: {
        type: Date,
        required: true
    },
    auto_renewal: {
        type: Boolean,
        default: false
    }
})


const MembershipModel = mongoose.model('Membership', membershipSchema);

module.exports = MembershipModel;