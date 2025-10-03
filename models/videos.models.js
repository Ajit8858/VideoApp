const mongoose = require('mongoose')

const videoSchema = new mongoose.schema({
    videoFile: {
        type: String,
        required: true
    },
    thumbnail: {
        type: String,
        required: true
    },
    title: {
        type: String
    },
    description: {
        type: String
    },
    number: {
        type: Number,
        default: 0
    },
    views: {
        type: Number,
        default: 0
    },
    isPubliced: {
        type: Boolean
    },
    owner: {
        type: String
    }
})

const Videos = mongoose.model("Videos", videoSchema)

export default Videos