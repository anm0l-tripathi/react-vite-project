

import mongoose from 'mongoose'


const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true,
    },


   email:{
        type:String,
        required: true,
        unique:true,
    },

    mobile: {
    type: String,
    required: true,
    unique: true,
     sparse: true
},


    password:{
        type:String,
        required: true,
    },


    role:{
        type:String,
        enum:["owner","user"],
        default:'user'
    },


      image:{
        type:String,
        
        default:'',
      },
     
      document: {
            type: String,
            unique: true,
            default: ""
},

},{timestamps:true}
)

const User =  mongoose.model('User', userSchema);


export default User
