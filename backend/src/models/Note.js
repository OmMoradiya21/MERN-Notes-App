import mongoose from "mongoose";

// 1. `Note` schema definition
// 2. `Note` model creation

const noteSchema = new mongoose.Schema({
    title:{
        type : String,
        required : true
    },
    content : {
        type : String,
        required : true
    }
},
{
    timestamps : true // Automatically adds createdAt and updatedAt fields
});

const Note = mongoose.model('Note', noteSchema);

export default Note;