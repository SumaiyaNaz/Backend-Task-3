import Users from "../Models/UserSchema.js";

//Add user in database
const addUser = async (req,res)=>{
    console.log(req.body);
    try {
        //new means we are creating constructor
        const user = new Users(req.body)
        //save function will save data in db
        const data = await user.save()
        console.log(data);
        res.json({
            status : true ,
            message : 'User created successfully',
            user : data
        })
    } catch (error) {
        console.log('Error in creating user --->',error);
        res.json({
            status : false ,
            message : error.message
        })
        
    }
}

//Fetch all users from database
const allUsers = async (req,res)=>{
    try {
        const user = await Users.find() //for all data and for specific data ({name : 'sana'})
        res.json({
            status : true ,
            message : 'Users fetched successfully',
            data : user
        })
    } catch (error) {
        console.log('Error in fetching users --->',error);
        res.json({
            status : false ,
            message : error.message
        })
    }
}

//Fetch single user from database
const getUser = async (req,res)=>{
    try {
        const {id} = req.params
        const user = await Users.findById(id) //for data finding using id
        if(user == null){
            return res.json({
            status : false ,
            message : 'Cannot find user'
        })
        }
        res.json({
            status : true ,
            message : 'User fetched successfully',
            data : user
        })
    } catch (error) {
        console.log('Error in fetching user --->',error);
        res.json({
            status : false ,
            message : error.message
        })
    }
}

//Update user
const updateUser = async (req,res)=>{
    try {
        const {id} = req.params
        console.log('Data before updating --->',req.body);
        
        const user = await Users.findByIdAndUpdate(id,req.body , {new :true}) //for data finding using id
        console.log('Data after updating --->',user);
        
        if(user == null){
            return res.json({
            status : false ,
            message : 'Cannot find user'
        })
        }
        res.json({
            status : true ,
            message : 'User updated successfully',
            updatedData : user
        })
    } catch (error) {
        console.log('Error in updating user --->',error);
        res.json({
            status : false ,
            message : error.message
        })
    }
}

//Delete user
const deleteUser = async (req,res)=>{
    try {
        const {id} = req.params
        
        const user = await Users.findByIdAndDelete(id) 
        
        res.json({
            status : true ,
            message : 'User deleted successfully'
        })
    } catch (error) {
        console.log('Error in deleting user --->',error);
        res.json({
            status : false ,
            message : error.message
        })
    }
}

//Login user
const loginUser = async (req,res)=>{
    try {
        const {email,password} = req.body

        if(!email || !password){
            return res.json({
            status : false ,
            message : 'All fields are required'
        })
        }

        const user = await Users.findOne({email : email}) 
        
        if(user == null){
            return res.json({
            status : false ,
            message : 'Cannot find user'
        })
        }

        if(user.password != password){
            return res.json({
            status : false ,
            message : 'Invalid credentials'
        })
        }

        res.json({
            status : true ,
            message : 'User log in successfully'
        })
    } catch (error) {
        console.log('Error in login user --->',error);
        res.json({
            status : false ,
            message : error.message
        })
    }
}

export {addUser , allUsers , getUser , updateUser , deleteUser , loginUser}