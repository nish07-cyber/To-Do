const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let tasks = [];

// CREATE
app.post("/tasks", (req, res) => {
    const text = req.body.text;

    if (!text || text.trim() === "") {
        return res.status(400).json({ error: "Task cannot be empty" });
    }

    const task = { id: Date.now(), text: text.trim() };
    tasks.push(task);

    res.status(201).json(task);
});

// READ
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// UPDATE
app.put("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const newText = req.body.text;

    if (!newText || newText.trim() === "") {
        return res.status(400).json({ error: "Task cannot be empty" });
    }

    let found = false;

    tasks = tasks.map(t => {
        if (t.id === id) {
            found = true;
            return { ...t, text: newText.trim() };
        }
        return t;
    });

    if (!found) {
        return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task updated successfully" });
});

// DELETE
app.delete("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const newTasks = tasks.filter(t => t.id !== id);

    if (newTasks.length === tasks.length) {
        return res.status(404).json({ error: "Task not found" });
    }

    tasks = newTasks;

    res.json({ message: "Task deleted successfully" });
});

// PORT for deployment
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});