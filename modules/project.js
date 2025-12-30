const mongoose = require("mongoose");
const projectSchema = new mongoose.Schema({
  title: { type: String, minLenght: 3, required: true },
  description: {
    type: String,
    minLenght: 5,
    required: true,
  },
  technologies_used: {
    type: Number,
    minLenght: 8,
    required: true,
    unique: true,
  },
  links: {
    type: String,
    required: true,
  },
});
module.exports = mongoose.model("project", projectSchema);
