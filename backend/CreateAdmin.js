const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

const createAdmin = async () =>{
    try {
        await mongoose.connect(process.env.Mongo_URI);
        console.log("Database Connectd");

        const existingAdmin = await User.findOne({
            email: "admin@gmail.com"
        });

        if(existingAdmin){
            console.log("Admin already exists");
            return;
        }

            const hashedpassword = await bcrypt.hash("admin123",10);

            const admin = new User({
                name: "admin",
                email: "admin@1234",
                password: hashedpassword,
                role: "admin"
            });
            await admin.save();
            console.log("Admin created successfully");
        } catch(error){
            console.log(error.message);
    } finally {
        await mongoose.connection.close();
    }
}
createAdmin();