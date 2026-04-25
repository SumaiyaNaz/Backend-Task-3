import mongoose from "mongoose";

//new means we are making cntructor
const UserSchema = new mongoose.Schema({
  //prorperty is name and in {} we write requirements
  name: {
    type: String,
    required: true,
    minLength: [4, "Minimum 4 required"]
    //Minimum 4 required is error message
  },
   //prorperty is email and in {} we write requirements
  email: {
    type: String,
    unique: true,
    required: true
  },
   //prorperty is password and in {} we write requirements
  password: {
    type: String,
    required: true,
    minLength: [8, "Minimum 8 required"],
    //Minimum 8 required is error message
  }},{
    timestamps : true
    //show created time , updated time of data
  
});

//make a folder in mongodb compass and check this schema requirements
const Users = mongoose.model('user',UserSchema)

export default Users;