const mongoose=require("mongoose")
const jwt=require("jsonwebtoken")
const taskModel=require("../models/task.model")
const userModel=require("../models/user.model")

function taskData(task){
    return {
        id:task._id,
        title:task.title,
        description:task.description || "",
        status:task.status,
        priority:task.priority,
        dueDate:task.dueDate,
        ownerId:task.ownerId,
        createdAt:task.createdAt,
        updatedAt:task.updatedAt
    }
}

async function createTask(req,res){
    try{
        const token=req.cookies.token

        if(!token){
            return res.status(401).json({
                success:false,
                message:"Unauthorized"
            })
        }

        const decoded=jwt.verify(token,process.env.JWT_SECRETKEY)
        const user=await userModel.findById(decoded.id)

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }

        const { title,description,status,priority,dueDate }=req.body

        if(!title){
            return res.status(400).json({
                success:false,
                message:"Title is required"
            })
        }

        const task=await taskModel.create({
            title,
            description:description || "",
            status:status || "todo",
            priority:priority || "medium",
            dueDate:dueDate || null,
            ownerId:user._id
        })

        res.status(201).json({
            success:true,
            message:"Task created",
            data:taskData(task)
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Server error"
        })
    }
}

async function getAllTasks(req,res){
    try{
        const token=req.cookies.token

        if(!token){
            return res.status(401).json({
                success:false,
                message:"Unauthorized"
            })
        }

        const decoded=jwt.verify(token,process.env.JWT_SECRETKEY)
        const user=await userModel.findById(decoded.id)

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }

        let tasks

        if(user.role==="admin"){
            tasks=await taskModel.find().sort({ createdAt:-1 })
        }
        else{
            tasks=await taskModel.find({ ownerId:user._id }).sort({ createdAt:-1 })
        }

        res.status(200).json({
            success:true,
            data:tasks.map(taskData)
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Server error"
        })
    }
}

async function getSingleTask(req,res){
    try{
        const token=req.cookies.token

        if(!token){
            return res.status(401).json({
                success:false,
                message:"Unauthorized"
            })
        }

        const decoded=jwt.verify(token,process.env.JWT_SECRETKEY)
        const user=await userModel.findById(decoded.id)

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }

        const { id }=req.params

        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success:false,
                message:"Invalid task id"
            })
        }

        const task=await taskModel.findById(id)

        if(!task){
            return res.status(404).json({
                success:false,
                message:"Task not found"
            })
        }

        if(user.role!=="admin" && task.ownerId.toString()!==user._id.toString()){
            return res.status(403).json({
                success:false,
                message:"Access denied"
            })
        }

        res.status(200).json({
            success:true,
            data:taskData(task)
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Server error"
        })
    }
}

async function updateTask(req,res){
    try{
        const token=req.cookies.token

        if(!token){
            return res.status(401).json({
                success:false,
                message:"Unauthorized"
            })
        }

        const decoded=jwt.verify(token,process.env.JWT_SECRETKEY)
        const user=await userModel.findById(decoded.id)

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }

        const { id }=req.params

        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success:false,
                message:"Invalid task id"
            })
        }

        const task=await taskModel.findById(id)

        if(!task){
            return res.status(404).json({
                success:false,
                message:"Task not found"
            })
        }

        if(user.role!=="admin" && task.ownerId.toString()!==user._id.toString()){
            return res.status(403).json({
                success:false,
                message:"Access denied"
            })
        }

        const { title,description,status,priority,dueDate }=req.body

        if(title!==undefined) task.title=title
        if(description!==undefined) task.description=description
        if(status!==undefined) task.status=status
        if(priority!==undefined) task.priority=priority
        if(dueDate!==undefined) task.dueDate=dueDate || null

        await task.save()

        res.status(200).json({
            success:true,
            message:"Task updated",
            data:taskData(task)
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Server error"
        })
    }
}

async function deleteTask(req,res){
    try{
        const token=req.cookies.token

        if(!token){
            return res.status(401).json({
                success:false,
                message:"Unauthorized"
            })
        }

        const decoded=jwt.verify(token,process.env.JWT_SECRETKEY)
        const user=await userModel.findById(decoded.id)

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }

        const { id }=req.params

        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success:false,
                message:"Invalid task id"
            })
        }

        const task=await taskModel.findById(id)

        if(!task){
            return res.status(404).json({
                success:false,
                message:"Task not found"
            })
        }

        if(user.role!=="admin" && task.ownerId.toString()!==user._id.toString()){
            return res.status(403).json({
                success:false,
                message:"Access denied"
            })
        }

        await taskModel.findByIdAndDelete(id)

        res.status(200).json({
            success:true,
            message:"Task deleted"
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Server error"
        })
    }
}

module.exports={ createTask,getAllTasks,getSingleTask,updateTask,deleteTask }
