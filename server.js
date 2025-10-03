const express = require('express')
const app = express();
const port = 3000
const mongoose = require('mongoose')
require('dotenv').config()
const userRoute = require('./routes/user.route')
const videoRoute = require('./routes/video.route')
async function mongodb(){
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Mongo database connect")
        app.listen(port, () =>{
        console.log('Server is listening at port ', {port})
    })
    }catch(err){
        console.log(err);
    }
}

app.use(express.json());
app.use('/', userRoute)
try{
    mongodb();
}catch(err){
    console.log("data base connection error");
}