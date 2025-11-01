import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import experienceRouter from "./routes/experience.js"
import bookingRouter from "./routes/bookingRouter.js"
import promoRouter from "./routes/promoRoutes.js"


const app= express()
app.use(cors())
app.use(express.json())
app.use("/api",experienceRouter)
app.use("/api/bookings",bookingRouter)
app.use("/api/promo",promoRouter) 

const MONGO_URI = "mongodb://127.0.0.1:27017/travel";

mongoose.connect(MONGO_URI)
              .then(()=> console.log("connected to mongodb"))
              .catch((err) => console.error("mongodb connecion error",err))

const PORT=8000
app.listen(PORT,() => console.log("server runnning on port 8000"))