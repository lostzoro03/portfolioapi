const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name: { type: String, minLenght: 3, required: true },
  bio: {
    type: String,
    minLenght: 5,
    required: true,
  },
  phone: {
    type: Number,
    minLenght: 8,
    required: true,
    unique: true,
  },
  sociallinks: {
    type: String,
    required: true,
  },
});
module.exports = mongoose.model("user", userSchema);
