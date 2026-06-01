const mongoose = require('mongoose');

const noterSchema = new mongoose.Schema({
    title: String,
    descreaption: String
})

const noteModel = mongoose.model("note", noterSchema);

module.exports = noteModel;