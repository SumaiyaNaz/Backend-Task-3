import express from 'express'
import connectDB from "./Config/db.js"
import dotenv from 'dotenv'
import { authroute } from './Routes/AuthRoutes.js'
import Users from './Models/UserSchema.js'

const app = express()

//As we have use env variable in our db.js file thats y we use this
dotenv.config()
 
//Function call to coonect data base
connectDB()

//To check if the varaible in env file is correct or not
console.log(process.env.CONNECTIONSTRING);

//Middleware to parse data
app.use(express.json())

//Initial get request to check if server is working or not
app.get('/',(req,res)=>{
    res.json({
        message : 'Server is running successfully'
    })
})

//Base url 
app.use('/api/v1/auth' , authroute)
//authroute is mein sari api hein with end points

//Creating server
app.listen(process.env.PORT , ()=>{
    console.log('Server is running successfully at ' , process.env.PORT);
})