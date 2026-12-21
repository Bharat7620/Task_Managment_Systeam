const User = require("../models/User");
const bcrypt = require("bcryptjs");

const createUser = async (req,res) =>{
    try{
        const {name,email,password,role} = req.body;

        if(!name || !email || !password || !role) {
            return res.status(400).json({
                message: "please enter all fields"
            })
        }

        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({
                message: "email already exist"
            })
        }
        const hashedpassword = await bcrypt.hash(password,10);

        const user = new User({
            name,
            email,
            password: hashedpassword,
            role
        });
        await user.save();

        res.status(201).json({
            message: "user created successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role

            }
        });
    }
    catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {createUser};
