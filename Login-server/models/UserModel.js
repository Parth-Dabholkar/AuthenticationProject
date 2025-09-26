const mongoose = require("mongoose");
const { nanoid } = require("nanoid");

//Schema creation
const Schema = mongoose.Schema;
const userSchema = new Schema({
  lid: {
    type: String,
    default: () => nanoid(10),
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  logindate: {
    type: Date,
    default: Date.now,
  },
});

//Model Creation and export
const UserModel = mongoose.model('loginuser', userSchema)

module.exports = UserModel