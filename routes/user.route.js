const express = require('express');
const route = express.Router(); 
const upload = require('../middleware/multer.middleware')
const User = require('../models/users.models')
const uploadedFile = upload.files([{name: 'avatar', maxCount: 1}, {name: 'coverImage', maxCount: 1}])
route.post('/register', uploadedFile, (req, res) => {
    const { userName, email, fullName, password} = req.body;
    req.files['avatar'][0] 

    const existedUser = User.findOne({
        $or: [{userName}, {email}]
    })
    if (existedUser){
        res.send(401).json({message: "already user exist"})
    }
    res.status(200).json({ email: {password}, password: {password} });
});

module.exports = route
