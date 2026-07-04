// You have to be in the same folder as package.json to run nodemon
const express = require('express')
const app = express()
const tasks = require('./routes/task')
const connectDB = require('./db/connect')
require('dotenv').config()
const notFound = require('./middleware/not-found.js')
const errorHandlerMiddleware = require('./middleware/error-handler.js')

console.log('Task Manager App')

// middleware
app.use(express.static('./public'))
app.use(express.json()) // if we do not use this we won't have the data in req.body

// routes

app.use('/api/v1/tasks', tasks)

app.use(notFound) // this should be the last middleware in the stack, otherwise it will catch all the requests and send a 404 status code.
app.use(errorHandlerMiddleware) // this should be the last middleware in the stack, otherwise it will catch all the requests and send a 500 status code.
const port = process.env.PORT || 3000 // for the terminal, you need to use $env:PORT=6000; node app.js

const start = async() => {
    try {
        await connectDB(process.env.MONGO_URI)
        app.listen(port, console.log(`Server listening on port ${port}...`))
    } catch (error) {
        console.log(error)
    }
}

start()


// app.get('/api/v1/tasks') - get all the tasks
// app.post('/api/v1/tasks') - create a new task
// app.get('/api/v1/tasks/:id') - get a single task
// app.patch('/api/v1/tasks/:id') - update task
// app.delete('/api/v1/tasks/:id') - delete task