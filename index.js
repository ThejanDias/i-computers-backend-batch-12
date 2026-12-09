import express, { application } from 'express'
import mongoose from 'mongoose'
import studentRouter from './routes/studentRouter.js'
import userRouter from './routes/userRouter.js'
import authenticateUser from './middlewares/authenticate.js'
import productRouter from './routes/productRouter.js'
import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoUri = "mongodb+srv://dilumthejan_db_user:k5book4ty3dqpKdl@cluster0.nmnu2ur.mongodb.net"

mongoose.connect(mongoUri).then(
    ()=>{
        console.log("Connected to MongoDB")
    }
)


const app = express()

app.use( express.json() )

app.use(authenticateUser)

app.use("/students", studentRouter)
app.use("/users", userRouter)
app.use("/products", productRouter)
 
app.listen( 3000 ,
    ()=>{
      console.log("Server is running!")  
    }
)