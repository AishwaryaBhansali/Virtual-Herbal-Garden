const mongoose = require('mongoose');

// Define the schema
const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    password: { type: String, required: true }
}, { collection: 'accounts' }); 

// Export the model
module.exports = mongoose.model('User', UserSchema);
