const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [];

app.post("/tasks", (req, res) => {
  const { title, userId } = req.body;

  const newTask = {
    id: tasks.length + 1,
    title,
    userId,
  };

  tasks.push(newTask);
  res.json(newTask);
});

app.get("/tasks/:userId", (req, res) => {
  const userId = parseInt(req.params.userId);
  const userTasks = tasks.filter(task => task.userId === userId);
  res.json(userTasks);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});