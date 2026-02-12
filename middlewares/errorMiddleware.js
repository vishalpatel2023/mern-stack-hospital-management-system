class ErrorHandler extends Error{
    constructor(message,statusCode){
        super(message);
        this.statusCode = statusCode;
    }
}

export const errorMiddleWare = (req,res,next)=>{
    err.message = err.message || "Internal Server Error";
    err.statusCode = err.statusCode || 500;

    //to prevent duplicates items in database means like email etc should be unique
    //11000 came from database error
    if(err.code === 11000){
        const message = `Duplicates ${Object.keys(err.keyValue)}`;
        err = new ErrorHandler(message,400);
    }
    if(err.name === "JsonWebTokenError"){
        const message = "Json Web Token is invalid, Try Again";
        err = new ErrorHandler(message,400);
    }
    if(err.name === "TokenExpiredError"){
        const message = "Json Web Token is expired, Try Again";
        err = new ErrorHandler(message,400);
    }
    //in case type error mismatch etc like firstName if i fill number then this error handler will catch that
    if(err.name === "CastError"){
        const message = `Invalid ${err.path}`;
        err = new ErrorHandler(message,400);
    }

    return res.status(err.statusCode).json({
        success: false,
        message: err.message
    });
}

export default ErrorHandler;