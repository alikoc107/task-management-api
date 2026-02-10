const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');

// Create a new task
router.post('/', taskController.createTask);

// Get all tasks
router.get('/', taskController.getAllTasks);

// Delete a task by id
router.delete('/:id', taskController.deleteTask);

// Update a task by id
router.patch('/:id', taskController.updateTask);


module.exports = router;