const mongoose=require("mongoose")

const taskSchema=new mongoose.Schema({
    title:String,
    description:String,
    status:{
        type:String,
        default:"todo"
    },
    priority:{
        type:String,
        default:"medium"
    },
    dueDate:Date,
    ownerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    }
},{
    timestamps:true
})

taskSchema.index({ ownerId:1 })
taskSchema.index({ status:1 })

const taskModel=mongoose.model("task",taskSchema)

module.exports=taskModel
