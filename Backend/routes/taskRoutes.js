const express = require("express");

const {getAllTasks,createTask,updateTask,getTaskById,deleteTask} = require("../controllers/taskController");
const validateTask = require("../middleware/validateTask");
const authenticate = require("../middleware/authenticate");

const router = express.Router();

router.use(authenticate);

router.get("/", getAllTasks);

router.post("/",  validateTask, createTask);

router.put("/:id",validateTask,  updateTask);



router.delete("/:id", deleteTask);

router.get("/:id", getTaskById);

module.exports = router;