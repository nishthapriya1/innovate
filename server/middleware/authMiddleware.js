const jwt = require("jsonwebtoken");

const User = require("../models/User");


const protect = async (req, res, next) => {

    try {

        let token;


       
        if(

            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")

        ) {

            // Extract token
            token = req.headers.authorization.split(" ")[1];


            // Verify token
            const decoded = jwt.verify(

                token,
                process.env.JWT_SECRET

            );


            // Get user from DB
            req.user = await User.findById(decoded.id)
                .select("-password");


            next();

        } else {

            return res.status(401).json({
                message: "Not Authorized"
            });

        }

    } catch(error) {

        return res.status(401).json({
            message: "Token Failed"
        });

    }

};

module.exports = protect;