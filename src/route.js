const express=require("express")
const todoController=require("./controller")

const route=express()

route.get("/",todoController.getAllTask)
route.post("/",todoController.createTask)
route.delete("/:id",todoController.deleteTask)



module.exports=route