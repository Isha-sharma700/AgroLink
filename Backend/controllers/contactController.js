const Contact = require('../models/contact');

exports.submitContactForm = async (req, res) => {
    const { name, email, subject, message, userType } = req.body;
    try {
        const newContact = new Contact({
            name,
            email,
            subject,
            message,
            role: userType || 'consumer'
        });
        await newContact.save();
        res.status(201).json({ message: "Contact form submitted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Failed to submit contact form", error: err.message });
    }
};
