
const tasks = require("../data/tasks");
const { randomUUID } = require("crypto");

const getAllTasks = (req, res) => {

    const { status, priority, sortBy, order = "asc" } = req.query;

    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    
    if (
        !Number.isSafeInteger(page) ||
        !Number.isSafeInteger(limit) ||
        page < 1 || limit < 1 || limit > 100
    ) {
        return res.status(400).json({
            message: "Invalid page or limit"
        });
    }

  
    if (status !== undefined &&
        !["pending", "in-progress", "completed"].includes(status)) {
        return res.status(400).json({
            message: "Invalid status"
        });
    }

    if (priority !== undefined &&
        !["low", "medium", "high"].includes(priority)) {
        return res.status(400).json({
            message: "Invalid priority"
        });
    }

    let result = [];

   for (let i = 0; i < tasks.length; i++) {

    if (tasks[i].userId !== req.user.id) {
        continue;
    }

    if (status && tasks[i].status !== status) {
        continue;
    }

    if (priority && tasks[i].priority !== priority) {
        continue;
    }

    result.push(tasks[i]);
}

 
    if (sortBy !== undefined &&
        !["title", "createdAt", "updatedAt"].includes(sortBy)) {
        return res.status(400).json({
            message: "Invalid sorting field"
        });
    }

    if (order !== "asc" && order !== "desc") {
        return res.status(400).json({
            message: "Invalid sorting order"
        });
    }


    if (sortBy) {

        result.sort((a, b) => {

            if (order === "desc") {
                return b[sortBy].localeCompare(a[sortBy]);
            }

            return a[sortBy].localeCompare(b[sortBy]);
        });
    }

    const totalTasks = result.length;
    const totalPages = Math.ceil(totalTasks / limit);

    const start = (page - 1) * limit;
    const end = start + limit;

    const paginatedTasks = result.slice(start, end);

    return res.status(200).json({
        totalTasks: totalTasks,
        totalPages: totalPages,
        currentPage: page,
        limit: limit,
        tasks: paginatedTasks
    });
};

const createTask = (req, res) => {

    const { title, description, status, priority } = req.body;

    const newTask = {
        id: randomUUID(),
        userId: req.user.id,
        title: title.trim(),
        description: description.trim(),
        status: status ?? "pending",
        priority: priority ?? "medium",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
};


const getTaskById= (req,res)=>{
    const id= req.params.id;

    const task = tasks.find(
    task => task.id === id && task.userId === req.user.id
);

     if(!task){
        res.status(404).json({
            message:"no task exist"
        })
     }

      res.status(200).json(task);
}

const updateTask = (req, res) => {

    const id = req.params.id;

   const task = tasks.find(
    task => task.id === id && task.userId === req.user.id
);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const { title, description, status, priority } = req.body;

    task.title = title.trim();
    task.description = description.trim();
    task.status = status ?? task.status;
    task.priority = priority ?? task.priority;
    task.updatedAt = new Date().toISOString();

    res.status(200).json({
        message: "Task updated successfully",
        task: task
    });
};


const deleteTask = (req, res) => {

    const id = req.params.id;

    const index = tasks.findIndex(
    task => task.id === id && task.userId === req.user.id
);

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks.splice(index, 1);

    res.status(200).json({
        message: "Task deleted successfully"
    });
};

module.exports = {
    getAllTasks,
    createTask,
    getTaskById,
    deleteTask,
    updateTask
};