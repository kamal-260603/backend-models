import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema({
    content:{
        type:String,
        requires:true
    },
    complete:{
        type:Boolean,
        default:false
    },
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    subTodo:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"SubTodo"
        }
    ]//Array of subTodos
},{timestamps:true})

export const Todo = mongoose.model("Todo",TodoSchema);