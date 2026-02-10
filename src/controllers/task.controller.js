const tasks = require('../data/tasks');

let currentId = 1;

// Create a new task
exports.createTask = (req, res) => {
    const { title } = req.body;

    if (!title || title.trim() === '') {
        return res.status(400).json({ error: 'Title is required' });
    }

    const newTask = {
        id: currentId++,
        title,
        completed: false,
        createdAt: new Date()
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
};

// Get all tasks
exports.getAllTasks = (req, res) => {
    res.status(200).json(tasks);
};

// Delete a task by id
exports.deleteTask = (req, res) => {
    const id = parseInt(req.params.id);

    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }

    tasks.splice(index, 1);

    res.status(200).json({ message: 'Task deleted successfully' });
};


exports.updateTask = (req, res) => {
    const id = parseInt(req.params.id);
    const { completed } = req.body;

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }

    if (typeof completed !== 'boolean') {
        return res.status(400).json({ error: 'completed must be boolean' });
    }

    task.completed = completed;
    res.json(task);
};
