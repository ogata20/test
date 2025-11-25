const todoModel = require('../models/todoModel.js');

exports.getAllTodos = async (req, res) => {
    try {
        const todos = await todoModel.getAll();
        res.json(todos);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createTodo = async (req, res) => {
    try {
        const { task } = req.body;
        if (!task) {
            return res.status(400).json({ message: "Task is required" });
        }
        const newTodo = await todoModel.create(task);
        res.status(201).json(newTodo);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const { task, status } = req.body;

        const existingTodo = await todoModel.getById(id);
        if (!existingTodo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        const updatedTask = task || existingTodo.task;
        const updatedStatus = status || existingTodo.status;

        await todoModel.update(id, updatedTask, updatedStatus);
        const updatedTodo = await todoModel.getById(id);
        res.json(updatedTodo);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await todoModel.delete(id);
        if (result.changes === 0) {
            return res.status(404).json({ message: "Todo not found" });
        }
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
