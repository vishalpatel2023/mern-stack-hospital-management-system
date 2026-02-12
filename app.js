import express from "express"
import {config} from "dotenv"

import cors from "cors"
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";
import { dbConnection } from "./database/dbConnection.js";
import messageRouter from "./router/messageRouter.js"
import {errorMiddleWare} from './middlewares/errorMiddleware.js'

config({path: "./config/config.env"})
const app = express();

//middleware1
app.use(cors({
    origin: [process.env.FRONTED_URI, process.env.DASHBOARD_URL],
    methods: ["GET","POST","PUT","DELETE"],
    credentials: true,
}));

//middleware2
//to get cookie
app.use(cookieParser());
//to parse data in json format, json--> string
app.use(express.json());
//middleware3
//for multiple data type like date, string, numbers etc
app.use(express.urlencoded({extended: true}));
//for file upload
app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
}));

app.use("/api/v1/message",messageRouter);

dbConnection();

//always use error middleware at the end

app.use(errorMiddleWare);

export default app;