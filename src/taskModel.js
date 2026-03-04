const mongoose=require("mongoose")

const taskSchema=new mongoose.Schema({
    task:String,

},{
    timestamps:true
})


module.exports=mongoose.model("task",taskSchema)