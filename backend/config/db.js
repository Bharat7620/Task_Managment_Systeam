const mongoose = require('mongoose');

const connectdb = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`database connectd successfully`);
    } catch (error) {
        console.error('Error while connectiing database:', error);
    }
};

module.exports = connectdb;