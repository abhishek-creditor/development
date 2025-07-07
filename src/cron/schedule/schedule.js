
let sendPendingEmails = ()=> {
    console.log('Running email job...');
    // Your logic to send pending emails goes here
}

let updateProgressStatus = ()=>{
    console.log(  'Running progress update job...');
    // Your logic to update progress status goes here      
} 

let deleteOldRecords =()=>{
    console.log('Running cleanup job...');
    // Your logic to delete old records goes here   
}

module.exports = {sendPendingEmails , updateProgressStatus, deleteOldRecords};