
const express = require("express");
const router = express.Router();

const {createTask, getTasks,updateTask,deleteTask,addComment} = require("../controller/taskController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/", authMiddleware, roleMiddleware(["admin", "manager"]), createTask);
router.get("/", authMiddleware,roleMiddleware(["admin", "manager", "employee"]),getTasks);
router.put("/:id", authMiddleware, roleMiddleware(["admin", "manager"]),updateTask);
router.delete("/:id", authMiddleware, roleMiddleware(["admin", "manager"]), deleteTask);
router.post("/:id/comments", authMiddleware, roleMiddleware(["employee"]), addComment);
module.exports = router;
