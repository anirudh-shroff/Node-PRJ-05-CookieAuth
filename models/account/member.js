const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  fullName: { type: String },
  handle: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  phone: { type: Number, unique: true },
  password: { type: String, required: true },
  role: { type: String, required: true, default: 'admin' },
  avatar: { type: String },
  location: { type: String },
  bio: { type: String },
  otp: { type: Number, default: null }
});

module.exports = mongoose.model('Member', memberSchema, 'members');
