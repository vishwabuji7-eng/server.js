const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

var tasks = [];

// ADD TASK
app.post("/tasks", (req, res) => {
    tasks.push(req.body.task);
    res.send("Task Added");
});

// SHOW TASK
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// EDIT TASK
app.put("/tasks/:id", (req, res) => {
    var id = req.params.id;
    tasks[id] = req.body.task;
    res.send("Task Updated");
});

// DELETE TASK
app.delete("/tasks/:id", (req, res) => {
    var id = req.params.id;
    tasks.splice(id, 1);
    res.send("Task Deleted");
});

// SERVER
app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});