const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    type: {
        type: String,
        required: true
    },

    availability: {
        type: Boolean,
        default: true
    },

    bookedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    bookingDate: {
        type: Date
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "Resource",
    resourceSchema
);