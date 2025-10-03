const mongoose = require('mongoose')

const userSchema = new mongoose.schema(
    {
        userName: {
            type: String,
            required: true,
            trime: true,
            lowercase: true,
            index: true,
            unique: true
        },
        email: {
            type: String,
            required: true,
            unique: true
        },
        fulName: {
            type: String,
            required: true,
        },
        avatar: {
            type: String,
        },
        coverImage: {
            type: String
        },
        watchHistory: {
            type: schema.Types.ObjectId,
            ref: "Videos"
        },
        password: {
            type: String,
            required: [true, 'Password is required']
        },
        refershToken: {
            type: String
        },
        
    }
)

const User = mongoose.model('Userschema', userSchema)
export default User