import express from "express"
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import userRoute from "./routes/userRoutes.js";

import bookingRouter from "./routes/bookingRoutes.js";
import ownerRouter from "./routes/ownerRoutes.js";

import carRouter from "./routes/carRouter.js";

import smartSearchRoutes from "./routes/smartSearchRoutes.js"







// initialize Express App
const app = express()
//connect database
await connectDB()

//Middleware
app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>res.send("server is running"))

app.use('/api/user',userRoute)

app.use('/api/owner',ownerRouter)

app.use('/api/bookings',bookingRouter)

app.use("/api/cars", carRouter);

app.use("/api", smartSearchRoutes)



const PORT = process.env.PORT ||3000;

app.listen(PORT, ()=>console.log(`Server is running on ${PORT}`))


