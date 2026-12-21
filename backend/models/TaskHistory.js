const mongoose = require('mongoose');
const taskHistorySchema = new mongoose.Schema({
    taskId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Task',
        required:true
    },
    changedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    changeStatus    :{
        type:String,
        required:true
    },
    changeDate:{
        type:Date,
        default:Date.now
    }
},
{timestamps:true});
const TaskHistory = mongoose.model('TaskHistory', taskHistorySchema);
module.exports = TaskHistory;