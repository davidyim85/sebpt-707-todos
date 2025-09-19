const express = require('express');
//import the Todo variable
const Todo = require('./models/todos');

const app = express();


/////////////////////////////////////////////////////
// Middleware
/////////////////////////////////////////////////////
app.use(express.json()); //is a middleware that tells your app to automatically parse incoming requests with JSON payloads.
//this means we can send json data from our controllers

/////////////////////////////////////////////////////

//this endpoint gets all the todos from the our mongo DB
//then returns that list 
app.get('/alltodos', async (request, response) => {
    try {
        const listOfAllTodos = await Todo.find({});
        response.json(listOfAllTodos);
    } catch (error) {
        response.status(400).json({ error: error });
    }
});

//creates a todo entry
app.post('/createtodo', async (req, res) => {
    try {
        const todo = await Todo.create(req.body);
        res.status(201).json(todo);
    } catch (error) {
        res.status(400).json({ error: error });
    }
});


//get todo by specific ID 
app.get('/todo/:todoId', async (request, response) => {
    try {
        const todo = await Todo.findById(request.params.todoId);
        response.json(todo);
    } catch (error) {
        response.status(400).json({ error: error });
    }
});


//delete a todo by specific ID 
app.delete('/todo/:todoId', async (request, response) => {
    try {
        const todo = await Todo.findByIdAndDelete(request.params.todoId);
        response.json(todo);
    } catch (error) {
        response.status(400).json({ error: error });
    }
});


//update a todo by specific ID 
app.put('/todo/:todoId', async (request, response) => {
    try {
        const todo = await Todo.findByIdAndUpdate(
            request.params.todoId, //the id of the todo
            request.body, //the json that we will send to make that update
            {new: true} //this will respond with the updated object
        );
        response.json(todo);
    } catch (error) {
        response.status(400).json({ error: error });
    }
});



const PORT = 3000;
app.listen(PORT, () => { console.log(`listening to port ${PORT}`) })

