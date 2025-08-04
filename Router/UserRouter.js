import express from 'express'
import {deleteById , createUserHandler , getAllUsers , userById} from "../controller/UserController.js"
const UserRouter = express.Router();

const checkInput = function(req,res,next){
    if(req.method == "POST"){
        const UserDetails = req.body;
        const isEmpty = Object.keys(UserDetails).length == 0;
        if(isEmpty){
            res.status(404).json({
                status:"failure",
                message:"User details are empty"
            })
        }
    }
    else{
        next();
    }
};

UserRouter.get("/:userId" , userById);
UserRouter.post("/", checkInput , createUserHandler);
UserRouter.get("/", getAllUsers);
UserRouter.delete("/:userId",deleteById);

export default UserRouter