const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    comments: [
        {
            content: {type: String, required: true}
        }
    ]
}, { timestamps: true });
module.exports = mongoose.model("Post", postSchema);