const express = require('express');

const app = express()

app.use(express.json());

const notes = []



app.post('/notes', (req,res) => {
    notes.push(req.body);

    res.status(201).json({
        message: 'Note created successfully',
    })
})

app.get('/notes', (req,res) => {
    res.status(200).json({
        message: 'Notes retrieved successfully',
        notes:notes
    })
})

app.delete('/notes/:index', (req,res) => {
    const index = req.params.index;

    delete notes[index];

    res.status(200).json({
        message: 'Note deleted successfully',
    })
})

app.patch('/notes/:index', (req,res) => {
    const index = req.params.index
    const descreaption = req.body.descreaption;

    if (!notes[index]) {
        return res.status(404).json({
            message: 'Note not found'
        });
    }

    notes[index].descreaption = descreaption

    res.status(200).json({
        message: 'Note updated successfully',
    })
})
module.exports = app;