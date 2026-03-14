const Users = require('../models/userSchema');
const jwt = require('jsonwebtoken');

const authenticate = async (req,res,next)=>{

    try {

        const token = req.cookies.jwt;

        if(!token){
            return res.status(401).send("No Token");
        }

        const verifyToken = jwt.verify(token,process.env.SECRET_KEY);

        const rootUser = await Users.findOne({
            _id:verifyToken._id,
            "tokens.token":token
        });

        if(!rootUser){
            return res.status(401).send("User Not Found");
        }

        req.token = token;
        req.rootUser = rootUser;
        req.userId = rootUser._id;

        next();

    } catch (error) {

        console.log(error);
        res.status(401).send("Unauthorized");

    }

}

module.exports = authenticate;