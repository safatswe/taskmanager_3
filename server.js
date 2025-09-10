// Step 1: Import Express
const express = require("express");
const app = express();

// Step 2: Middleware to parse JSON requests
app.use(express.json());

// Step 3: In-memory storage for tasks
let tasks = [];
let nextId = 1;

// Step 4: CREATE a new task
app.post("/tasks", (req, res) => {
    const { title, description, status } = req.body;

    if (!title || !status) {
        return res.status(400).json({ error: "Title and status are required." });
    }

    const task = {
        id: nextId++,
        title,
        description: description || "",
        status
    };

    tasks.push(task);
    res.status(201).json(task);
});

// Step 5: READ all tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// Step 6: READ a single task by ID
app.get("/tasks/:id", (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) {
        return res.status(404).json({ error: "Task not found." });
    }
    res.json(task);
});

// Step 7: UPDATE a task by ID
app.put("/tasks/:id", (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) {
        return res.status(404).json({ error: "Task not found." });
    }

    const { title, description, status } = req.body;
    if (!title || !status) {
        return res.status(400).json({ error: "Title and status are required." });
    }

    task.title = title;
    task.description = description || "";
    task.status = status;

    res.json(task);
});

// Step 8: DELETE a task by ID
app.delete("/tasks/:id", (req, res) => {
    const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({ error: "Task not found." });
    }

    const deletedTask = tasks.splice(index, 1);
    res.json(deletedTask[0]);
});

// Step 9: Start the server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
