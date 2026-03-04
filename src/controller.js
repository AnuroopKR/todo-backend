const taskDb=require("./taskModel")

const todoController={
    createTask:async (req,res)=>{
        try {
            console.log(req.body)
            const {task}=req.body
        
        const taskData= new taskDb({
            task:task
        })
        
        const result=await taskData.save()

        return res.status(200).json(taskData)
        } catch (error) {
            return res.status(500).json("internal server error")
        }

    },

    deleteTask:async (req,res)=>{
        try {
            const id=req.params.id

        const result=await taskDb.findByIdAndDelete(id)
        if(!result){
            return res.json({message:"task not found"})
        }
        return res.status(200).json({message:"task remobved successfully"})
        } catch (error) {
            return res.status(500).json({message:"internal server error"})
        }
        
    },
    getAllTask:async (req,res)=>{
        try {
            const data=await taskDb.find()

            return res.status(200).json(data)
        } catch (error) {
            return res.status(500).json({message:"internal server error"})
        }
    }

}

module.exports =todoController