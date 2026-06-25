const User = require("../modals/userModels");
const bcrypt=require("bcryptjs");

// Register User
const register = async (req, res) => {
    try {
        console.log(req.body)
        const { username, email, password } = req.body;


        const userExist = await User.findOne({ email });

        if (userExist) {
            return res.status(400).json({
                msg: "Email already exists"
            });
        }
        

        const userCreated = await User.create({
            username,
            email,
            password
        });

        res.status(201).json({
            msg: "Registration Successful"
            ,token:await userCreated.generateToken(),
            token:await userCreated._id.toString(),
            
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            msg: "Internal Server Error"
        });
    }
};


const createUser = async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json({
            success: true,
            data: users
        });

    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error"
        });
    }
};

module.exports = {
    register,
    createUser
};