import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import ProductRouter from './Router/ProductRouter.js'
import UserRouter from './Router/UserRouter.js'

dotenv.config();
const { db_user , db_password} = process.env;
const app = express();
const dbURL = `mongodb+srv://${db_user}:${db_password}@cluster0.yayfp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
mongoose.connect(dbURL).then(function(connection){
    console.log("Connection Successfull");
}).catch(err => console.log(err));

app.use(express.json());
app.use("/api/user", UserRouter);
app.use("/api/product", ProductRouter); 

app.use(function(req,res){
    res.status(200).json({
        status:"failure",
        message:"404 page not found"
    })
})
const port = process.env.PORT || 3000 ;
app.listen(port, function(req,res){
    console.log(`Server is running at this port ${port}`);
})