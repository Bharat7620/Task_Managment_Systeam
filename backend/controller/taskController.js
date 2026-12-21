
const Task = require("../models/Task");
const User = require("../models/User");
const TaskHistory = require("../models/TaskHistory");
const Comment = require("../models/Comment");
const sendEmail = require("../config/email");

const createTask = async (req, res) => {
    try {
        console.log("request body :", req.body);
        const {
            title,
            description,
            priority,
            dueDate,
            assignedTo
        } = req.body;

        if (!title || !description || !dueDate || !assignedTo) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        const employee = await User.findById(assignedTo);

        if (!employee || employee.role !== "employee") {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        const task = new Task({
            title,
            description,
            priority,
            dueDate,
            assignedTo,
            assignedBy: req.user.id
        });

        await task.save();
await sendEmail(
    employee.email,
    "New Task Assigned",
    `Hello ${employee.name},

A new task has been assigned to you.

Task: ${task.title}
Description: ${task.description}
Priority: ${task.priority}
Due Date: ${task.dueDate}`
);
        res.status(201).json({
            message: "Task Created successfully",
            task: task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getTasks = async (req, res) => {
    try {
        let tasks;

        if (req.user.role === "employee") {
            tasks = await Task.find({
                assignedTo: req.user.id
            })
            .populate("assignedTo", "name email")
            .populate("assignedBy", "name email");
        } else {
            tasks = await Task.find()
            .populate("assignedTo", "name email")
            .populate("assignedBy", "name email");
        }

        res.status(200).json({
            message: "Tasks fetched successfully",
            tasks: tasks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateTask = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const oldStatus = task.status;

        task.title = req.body.title || task.title;
        task.description = req.body.description || task.description;
        task.priority = req.body.priority || task.priority;
        task.status = req.body.status || task.status;
        task.dueDate = req.body.dueDate || task.dueDate;

        await task.save();

        if (oldStatus !== task.status) {
    await TaskHistory.create({
        taskId: task._id,
        changedBy: req.user.id,
        changeStatus: task.status
    });

    const employee = await User.findById(task.assignedTo);

    if (employee) {
        await sendEmail(
            employee.email,
            "Task Status Updated",
            `Hello ${employee.name},

Your task status has been updated.

Task: ${task.title}
Old Status: ${oldStatus}
New Status: ${task.status}`
        );
    }
}

        res.status(200).json({
            message: "Task updated successfully",
            task: task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const addComment = async (req, res) => {
    try {
        const { message } = req.body;
        const { id } = req.params;

        if (!message) {
            return res.status(400).json({
                message: "Please enter comment"
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        if (task.assignedTo.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You cannot comment on this task"
            });
        }

        const comment = new Comment({
            taskId: task._id,
            userId: req.user.id,
            message: message
        });

        await comment.save();

        res.status(201).json({
            message: "Comment added successfully",
            comment: comment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};



module.exports = {createTask,getTasks,updateTask,deleteTask, addComment } ;
