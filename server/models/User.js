//used for authentication and roles
const mongoose=require('mongoose');

const UserSchema=new mongoose.Schema({
  name: {type:String,required:true},
  email: {type:String,required:true,unique:true},
  password: {type:String, required:true},
  role:{
    type:String,
    enum:['farmer','buyer','admin'],
    default:'farmer'
  },
  location:{
    type:String,
    default:''
  },
  createdAt:{type:Date,default:Date.now}
});

module.exports=mongoose.model('User',UserSchema);