import express from 'express'
import { addUser, allUsers, deleteUser, getUser, loginUser, updateUser } from '../Controllrs/AuthController.js'

const authroute = express.Router()

authroute.post('/user',addUser)
authroute.get('/getusers',allUsers)
authroute.get('/user/:id',getUser)
authroute.put('/user/:id',updateUser)
authroute.delete('/user/:id',deleteUser)
authroute.post('/login',loginUser)

export {authroute}