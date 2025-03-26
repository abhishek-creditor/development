const nodemailer = require('nodemailer')


const sendContactEmail = async (contactDetails) => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS  
            }
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, 
            subject: 'New User Contact Submission',
            text: `You have a new contact request:\n\nName: ${contactDetails.first_name} ${contactDetails.last_name}\nEmail: ${contactDetails.email}\nPhone: ${contactDetails.phone}\nMessage: ${contactDetails.message}`,
            html: `<p><strong>Name:</strong> ${contactDetails.first_name} ${contactDetails.last_name}</p><p><strong>Email:</strong> ${contactDetails.email}</p><p><strong>Phone:</strong> ${contactDetails.phone}</p><p><strong>Message:</strong> ${contactDetails.message}</p>` // HTML version
        };

        await transporter.sendMail(mailOptions);
    } catch (err) {
        console.error(`Error sending email: ${err.message}`);
        throw new Error('Error sending email');
    }
};


module.exports = {sendContactEmail}