const express = require('express');
const multer = require('multer');
const uploadfile = require('./services/storage.services');
const postModel = require('./models/post.model');

const app = express();
app.use(express.json());

const uplode = multer({ storage : multer.memoryStorage()})


app.post('/create-post', uplode.single("image"),async (req, res) => {
    console.log(req.body);
    console.log(req.file);

    const result =  await uploadfile(req.file.buffer);
    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })

    return res.status(201).json({
        message: "Post created successfully",
        post
    })
})

app.get('/posts', async (req,res) => {
    const posts = await postModel.find();

    return res.status(200).json({
        message: "Posts fetched successfully",
        posts
    })
})




module.exports = app;

