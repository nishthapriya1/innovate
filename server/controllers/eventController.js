const Event = require("../models/Event");
const createEvent = async (req, res) => {

    try {

        const event = await Event.create({

            title: req.body.title,

            description: req.body.description,

            date: req.body.date,

            venue: req.body.venue,

            organizer: req.user._id

        });

        res.status(201).json(event);

    } catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// ================= GET ALL EVENTS =================

const getEvents = async (req, res) => {

    try {

        const events = await Event.find()
            .populate("organizer", "name email");

        res.status(200).json(events);

    } catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// ================= GET SINGLE EVENT =================

const getSingleEvent = async (req, res) => {

    try {

        const event = await Event.findById(req.params.id)
            .populate("organizer", "name email");

        if(!event) {

            return res.status(404).json({
                message: "Event not found"
            });

        }

        res.status(200).json(event);

    } catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// ================= UPDATE EVENT =================

const updateEvent = async (req, res) => {

    try {

        const event = await Event.findById(req.params.id);

        if(!event) {

            return res.status(404).json({
                message: "Event not found"
            });

        }

        event.title = req.body.title || event.title;

        event.description =
            req.body.description || event.description;

        event.date = req.body.date || event.date;

        event.venue = req.body.venue || event.venue;


        const updatedEvent = await event.save();

        res.status(200).json(updatedEvent);

    } catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// ================= DELETE EVENT =================

const deleteEvent = async (req, res) => {

    try {

        const event = await Event.findById(req.params.id);

        if(!event) {

            return res.status(404).json({
                message: "Event not found"
            });

        }

        await event.deleteOne();

        res.status(200).json({
            message: "Event deleted successfully"
        });

    } catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

};
module.exports = {
    createEvent, getEvents, getSingleEvent, deleteEvent, updateEvent
};