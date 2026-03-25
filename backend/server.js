import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import auth from "./Routes/auth.js"
import productrouter from "./Routes/productRoutes.js"
import cors from "cors"
import cartrouter from "./Routes/cartRoutes.js"

import orderrouter from "./Routes/orderRoutes.js"
import usersrouter from "./Routes/usersRoutes.js"
import cookieParser from "cookie-parser"
import reviewRouter from "./Routes/reviewRoutes.js"
import dashboardRouter from "./Routes/dashboardRoutes.js"
import contactrouter from "./Routes/contactRoutes.js"
import helmet from "helmet"
import morgan from "morgan"
import { apiLimiter } from "./Middleware/rateLimiter.js"



dotenv.config()
const app = express()
app.set("trust proxy", 1);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: false,
  })
);

app.use(morgan("dev"))




app.use(cookieParser())
app.use(cors({
    origin:process.env.FRONTEND_URL,
    credentials:true
}))
app.use(express.json())
app.use("/api", apiLimiter)

connectDB()



// userlogin
app.use("/api/auth",auth)
// products
app.use("/api",productrouter)
// carts
app.use("/api",cartrouter)
// orders
app.use("/api/orders",orderrouter)
//users
app.use("/api/admin",usersrouter)
//review
app.use("/api",reviewRouter)
//admin dashboard
app.use("/api/admin/dashboard",dashboardRouter)
//conatct
app.use("/api/contact",contactrouter)


const PORT = process.env.PORT || 5000

app.listen(PORT,() => {
    console.log(`Server is running on http://localhost:${PORT}`)
   
})