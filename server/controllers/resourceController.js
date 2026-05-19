const Resource = require("../models/Resource");


// ================= ADD RESOURCE =================

const addResource = async (req, res) => {

    try {

        const resource = await Resource.create({

            name: req.body.name,

            type: req.body.type

        });

        res.status(201).json(resource);

    } catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// ================= GET RESOURCES =================

const getResources = async (req, res) => {

    try {

        const resources = await Resource.find()
            .populate("bookedBy", "name email");

        res.status(200).json(resources);

    } catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// ================= BOOK RESOURCE =================

const bookResource = async (req, res) => {

    try {

        const resource = await Resource.findById(
            req.params.id
        );

        if(!resource) {

            return res.status(404).json({
                message: "Resource not found"
            });

        }


        // Check availability
        if(!resource.availability) {

            return res.status(400).json({
                message: "Resource already booked"
            });

        }


        resource.availability = false;

        resource.bookedBy = req.user._id;

        resource.bookingDate = new Date();


        const updatedResource =
            await resource.save();


        res.status(200).json(updatedResource);

    } catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// ================= DELETE RESOURCE =================

const deleteResource = async (req, res) => {

    try {

        const resource = await Resource.findById(
            req.params.id
        );

        if(!resource) {

            return res.status(404).json({
                message: "Resource not found"
            });

        }

        await resource.deleteOne();

        res.status(200).json({
            message: "Resource deleted"
        });

    } catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

};
module.exports = {

    addResource,
    getResources,
    bookResource,
    deleteResource

};