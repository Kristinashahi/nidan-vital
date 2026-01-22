const express = require ("express");

const cors =require("cors");


const app = express();

//middleware
app.use(cors());
app.use(express.json());


//test route

app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running', timestamp: new Date() });
  });


  module.exports = app;