const User = require("../models/User");

const Event = require("../models/Event");

const Task = require("../models/Task");


// ================= DASHBOARD STATS =================

const getDashboardStats = async (req, res) => {

    try {

        // Count users
        const totalUsers = await User.countDocuments();

        // Count events
        const totalEvents = await Event.countDocuments();

        // Count tasks
        const totalTasks = await Task.countDocuments();

        // Completed tasks
        const completedTasks = await Task.countDocuments({
            status: "completed"
        });

        // Pending tasks
        const pendingTasks = await Task.countDocuments({
            status: "pending"
        });


        res.status(200).json({

            totalUsers,
            totalEvents,
            totalTasks,
            completedTasks,
            pendingTasks

        });

    } catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    getDashboardStats
};