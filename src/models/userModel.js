const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true }, // Added unique constraint for email
  password: { type: String, required: true },
  resetPasswordToken: { type: String }, // Token for password reset
  resetPasswordExpires: { type: Date }  // Expiry time for the token
}, { collection: 'users' });

module.exports = mongoose.model('users', UserSchema);



// const mongoose = require('mongoose');

// const UserSchema = new mongoose.Schema({
//   username: { type: String, required: true, unique: true },
//   email: {type: String, required: true },
//   password: { type: String, required: true }
// },{ collection: 'users' });

// module.exports = mongoose.model('users', UserSchema);
