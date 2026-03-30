const express = require('express');
const app = express();
app.use(express.json());
const notes = []
app.post("/notes",(req,res)=>{
    notes.push(req.body);
    res.status(201).json({'message':'Note created successfully'});
})
app.get("/notes",(req,res)=>{
    res.status(200).json({
        message:"notes fetched succesfully",
        notes: notes
    })
})
app.delete("/notes/:index",(req,res)=>{
    const index = req.params.index;
    delete notes[index];
    res.status(200).json(
        {
            message:"note deleted successfully"
        });
})
app.patch("/notes/:index", (req, res) => {
    const index = req.params.index;
    const des = req.body.des;
    notes[index].des = des;
    res.status(200).json(
        {
            message:"note updated successfully",
        });
})

module.exports = app;
// app.get("/", (req,res) => {
//     res.send("hii i am home page");
// })
// app.get("/about", (req,res) => {
//     res.send("hii i am about page");
// })
// app.get("/profile/:name/:id", (req,res) => {
//     res.send(`hii i am profile page ${req.params.name} with ID ${req.params.id}`);
// })