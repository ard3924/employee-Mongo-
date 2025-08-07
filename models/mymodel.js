const mongoose = require('mongoose')
const empSchema = new mongoose.Schema({
    name: { type: String, required: true },
    designation: String,
    Location: String, 
    salary: Number
});
module.exports = mongoose.model('employees', empSchema)
