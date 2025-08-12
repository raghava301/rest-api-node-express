require('dotenv').config();
const routes = require('./routes/routes');
const express = require('express');

const mongoose = require('mongoose');
//impo2wrt { connect, connection } from 'mongoose';


//mongoose.connect(mongoString);
const mongoString = process.env.DATABASE_URL;
mongoose.connect(mongoString);
const database = mongoose.connection;
database.on('error', (error) => {
    console.log(error);
})

database.once('connected', () => {
    console.log('Database Connected')
});
 
const app = express();
app.use(express.json());
app.use('/api', routes);
app.listen(3000, () => { 
    console.log('Server is started on port 3000');
});