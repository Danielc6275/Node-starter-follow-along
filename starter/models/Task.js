const mongoose = require('mongoose')

const TaskSchema = new mongoose.Schema({
    name: {
        type: String, 
        required: [true, 'must provide name'],
        trim: true, 
        maxlength: [20, 'name cannot be more than 20 characters']
    }, 
    completed: {
        type: Boolean,
        default: false
    }
})
// Only the properties created in the schema will be passed to the database.

module.exports = mongoose.model('Task', TaskSchema)
// The first argument is the name of the collection in the database. 
// Mongoose will automatically create a collection with the plural name of the model. 
// In this case, it will create a collection called "tasks" in the database.
// The second argument is the schema that we want to use for this collection, meaning the structure of each document in the collection.

// The model method creates a new model based on the schema. 
// The first argument is the name of the model, and the second argument is the schema that we want to use for this model. 
// The model is a class that we can use to create new documents in the collection, and to query the collection for existing documents.