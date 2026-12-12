const validateTask = (req, res, next) => {

    const { title, description, status, priority } = req.body || {};

    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "Valid title is required"
        });
    }

    if (typeof description !== "string" || !description.trim()) {
        return res.status(400).json({
            message: "Valid description is required"
        });
    }

    const validStatus = ["pending", "in-progress", "completed"];

    if (status !== undefined && !validStatus.includes(status)) {
        return res.status(400).json({
            message: "Invalid status"
        });
    }

    const validPriority = ["low", "medium", "high"];

    if (priority !== undefined && !validPriority.includes(priority)) {
        return res.status(400).json({
            message: "Invalid priority"
        });
    }

    next();
};

module.exports = validateTask;