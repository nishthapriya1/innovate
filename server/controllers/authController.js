const User = require("../models/User");
const bcrypt = require("bcryptjs");
const registerUser = async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10)
        const user = await User.create({
            name: req.body.name,
        email: req.body.email,
          password:hashedPassword   
        })
       
        res.json(user);
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
module.exports = {
    registerUser
};