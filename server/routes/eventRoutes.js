const express = require("express");

const router = express.Router();

const {

    createEvent,
    getEvents,
    getSingleEvent,
    updateEvent,
    deleteEvent

} = require("../controllers/eventController");

const protect = require("../middleware/authMiddleware");


// Create Event
router.post("/", protect, createEvent);


// Get All Events
router.get("/", getEvents);


// Get Single Event
router.get("/:id", getSingleEvent);


// Update Event
router.put("/:id", protect, updateEvent);


// Delete Event
router.delete("/:id", protect, deleteEvent);


module.exports = router;