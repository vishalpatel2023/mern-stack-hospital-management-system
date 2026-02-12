import {catchAsyncError} from "../middlewares/catchAsyncError.js"
import { Message } from "../models/messageSchema.js";
import ErrorHandler from "../middlewares/errorMiddleware.js"

export const sendMessage = catchAsyncError(async(req,res,next)=>{
    //get request from frontend or postman
    const {firstName,lastName,email,phone,message} = req.body;

    //if any thing is missing then
    //(note to avoid writing the below line create a middleware for error control)
    // console.log(firstName, )
    if(!firstName || !lastName || !email || !phone || !message){
        // return res.status(400).json({
        //     success: false,
        //     message: "Please Fill Full Form",
        // });
        return next(new ErrorHandler("Please Fill Full Form",400));
    }
    await Message.create({firstName,lastName,email,phone,message});
    res.status(200).json({
        success: true,
        message: "Message Send Successfully!",
    });
})