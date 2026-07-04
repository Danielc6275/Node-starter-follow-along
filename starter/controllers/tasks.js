const Task = require('../models/Task')
const asyncWrapper = require('../middleware/async')
const { createCustomError } = require('../errors/custom-error')

const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find({}) // request
        res.status(200).json({ status: 'success', data: { tasks, nbHits: tasks.length }})

    } catch (error) {
        res.status(500).json({ msg: error }) 
    }
}

const createTask = asyncWrapper(async (req, res) => {
    const task = await Task.create(req.body)
    res.status(201).json({ task })

})

const getTask = asyncWrapper( async (req, res) => {
    
        const {id: taskID} = req.params
        const task = await Task.findOne({_id: taskID});
        // the findOne method is used to find a single document in the collection that matches the query.
        // _id is a special property that is automatically created by MongoDB for each document in a collection. 
            // It is a unique identifier for the document, and it is used to find the document in the collection.
        if (!task) {
            return next(createCustomError({msg: `no task with id : ${taskID}`}))
            
        }

        res.status(200).json({ task }) 
    
})


const deleteTask= asyncWrapper( async (req, res) => {

    const {id: taskID} = req.params;
    // The params property of the request object contains the route parameters, 
    // which are named URL segments that are used to capture the values specified at their position in the URL.
    const task = await Task.findOneAndDelete({_id: taskID});
    if (!task) {
        return next(createCustomError({msg: `no task with id : ${taskID}`}))
    }
    
    res.status(200).json({ task })
    // res.status(200).send()
    // res.status(200).json({ task: null, status: 'success'})

    
})

const updateTask= asyncWrapper( async (req, res) => {
    
    const {id: taskID} = req.params

    const task = await Task.findOneAndUpdate({_id: taskID}, req.body, {
        new: true, 
        runValidators: true
    })

    if (!task) {
        return next(createCustomError({msg: `no task with id : ${taskID}`}))
    }
    
    res.status(200).json({ task })

})

const editTask = asyncWrapper( async (req, res) => {
    
    const {id: taskID} = req.params
    const task = await Task.findOneAndUpdate({_id: taskID}, req.body, {
        new: true, 
        runValidators: true,
        overwrite: true
    })
    
    res.status(200).json({ task })

})

module.exports = {
    getAllTasks, 
    getTask,
    createTask,
    updateTask,
    deleteTask,
    editTask
}