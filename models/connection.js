//this is the file that will be the configuration object that is used to connect to mongo db.
//and also this object will be imported on the schema file

require('dotenv').config(); //load in my .env variables 
const mongoose = require('mongoose'); // import the mongoose package

//establish the connection to the mongo db using the connection string
mongoose.connect(process.env.MONGODB_URI); //THIS IS THE MOST IMPORTANT LINE. THIS CONNECTS TO OUR DB

//OPTIONAL LINES OF CODE: will check the status of our connection to the db
mongoose.connection
    .on('open', () => { console.log('connected to mongoose') })
    .on('close', () => { console.log('disconnected') })
    .on('error', (err) => { console.log('error', err) })

//export this mongoose connection configuration object
//since this object will be imported on the schema file
module.exports = mongoose; // this line allows the variable called mongoose to be exported