const express = require('express');
const app = express();
const port = 3000;
const todoRoutes = require('./routes/todos.js');

// Middleware to parse JSON bodies
app.use(express.json());

// Routes
app.use('/api/todos', todoRoutes);

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
