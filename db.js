const mongoose = require("mongoose");

//Define the MongoDB connection URL
const mongoURL = "mongodb://localhost:27017/hotel";

//setup Mongodb connection
mongoose.connect(mongoURL);

//get the default connection
//mongoose maintain a default connection object representing the MongoDB connection
const db = mongoose.connection;

//Define event listeners for database connection

db.on('connected', () => {
    console.log('connected to MongoDB server');
});

db.on('disconnected', () => {
    console.log('MongoDB disconnected');
});

db.on('error', (err) => {
    console.error('MongoDB connection error: ', err);
});

//export the database connection
module.exports = db;

