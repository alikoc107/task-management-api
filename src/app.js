const express = require('express');
const taskRoutes = require('./routes/task.routes');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/tasks', taskRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});