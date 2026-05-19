const express = require("express");

const router = express.Router();

const {

    addResource,
    getResources,
    bookResource,
    deleteResource

} = require("../controllers/resourceController");

const protect = require("../middleware/authMiddleware");


// Add Resource
router.post("/", protect, addResource);


// Get Resources
router.get("/", protect, getResources);


// Book Resource
router.put("/book/:id", protect, bookResource);


// Delete Resource
router.delete("/:id", protect, deleteResource);


module.exports = router;