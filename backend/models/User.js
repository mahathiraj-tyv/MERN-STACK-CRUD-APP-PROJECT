const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  aadhaar: {
    type: String,
    required: true,
    match: [/^\d{12}$/, "Aadhaar must be 12 digits"]
  },

  pan: {
    type: String,
    required: true,
    uppercase: true,
    match: [/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN format"]
  },

  phone: {
    type: String,
    match: [/^\d{10}$/, "Phone must be 10 digits"]
  },
  
  profilePic: {
    type: String
  },

  role: {
    type: String,
    default: "customer"
  },

  kycStatus: {
    type: String,
    default: "pending"
  },

  balance: {
    type: Number,
    default: 0
  }

}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);