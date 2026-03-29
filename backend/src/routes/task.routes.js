const express=require("express")
const taskController=require("../controllers/task.controller")

const router=express.Router()

router.post("/",taskController.createTask)
router.get("/",taskController.getAllTasks)
router.get("/:id",taskController.getSingleTask)
router.patch("/:id",taskController.updateTask)
router.delete("/:id",taskController.deleteTask)

module.exports=router
