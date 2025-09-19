///////////////////////////////////////////////
//////// Todos model                  ///////// 
///////////////////////////////////////////////


// import the VARIABLE called mongoose that i created in connection.js
const mongoose = require('./connection');


//create our SCHEMA
//SCHEMA: these are going to be the fields of our collection
const TodoSchema = new mongoose.Schema({
    text: String,  //the field is called text. And the name field holds a string type
    isComplete: Boolean, //the field is called isComplete. And the name field holds a Boolean type
}); 


//create a variable the holds all the configurations and schema. This is the object/"thing" that allows express and mongodb to 'talk to one another'
//This variable is the model variable
const Todo = mongoose.model('todo', TodoSchema);

//allow this Todo variable to be exported
module.exports = Todo;  


