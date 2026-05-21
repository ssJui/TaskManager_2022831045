const fs = require("fs");
const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {

    if (!req.body.title) {
        return res.status(400).json({
            message: "Title is required"
        });
    }

    const tasks = JSON.parse(fs.readFileSync("tasks.json"));

    const newTask = {
        id: Date.now(),
        title: req.body.title,
        description: req.body.description || "",
        status: req.body.status || "To Do"
    };

    tasks.push(newTask);

    fs.writeFileSync("tasks.json", JSON.stringify(tasks, null, 2));

    res.status(201).json(newTask);
});

router.get("/", (req, res) => {
    try {
        const tasks = JSON.parse(fs.readFileSync("tasks.json"));
        res.json(tasks);
    } catch (error) {
        res.status(500).json({
            message: "Error reading tasks"
        });
    }
});

router.get("/:id", (req, res) => {
    const tasks = JSON.parse(fs.readFileSync("tasks.json"));

    const task = tasks.find(t => t.id == req.params.id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
});

router.get("/:title", (req, res) => {
    const tasks = JSON.parse(fs.readFileSync("tasks.json"));

    const task = tasks.find(t => t.title == req.params.title);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
});

router.put("/:id", (req, res) => {
    const tasks = JSON.parse(fs.readFileSync("tasks.json"));

    const taskIndex = tasks.findIndex(t => t.id == req.params.id);

    if (taskIndex === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    tasks[taskIndex] = {
        ...tasks[taskIndex],
        title: req.body.title || tasks[taskIndex].title,
        description: req.body.description || tasks[taskIndex].description,
        status: req.body.status || tasks[taskIndex].status
    };

    fs.writeFileSync("tasks.json", JSON.stringify(tasks, null, 2));

    res.json(tasks[taskIndex]);
});

router.delete("/:id", (req, res) => {

    const tasks = JSON.parse(fs.readFileSync("tasks.json"));

    const task = tasks.find(t => t.id == req.params.id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const filteredTasks = tasks.filter(t => t.id != req.params.id);

    fs.writeFileSync("tasks.json", JSON.stringify(filteredTasks, null, 2));

    res.json({
        message: "Task deleted successfully"
    });
});


module.exports = router;