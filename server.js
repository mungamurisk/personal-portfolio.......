const express = require('express');
const app = express();

app.use(express.json());

let posts = [];

app.get('/posts', (req, res) => {
    res.json(posts);
});

app.post('/posts', (req, res) => {
    posts.push(req.body);
    res.json({ message: "Post Added" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});