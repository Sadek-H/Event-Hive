import express from 'express';
import router from './modules/auth/auth.route.js';
import eventrouter from './modules/event/event.route.js';
import bookingrouter from './modules/booking/booking.route.js';

const app = express();
app.use(express.json())

app.get("/", (req,res)=>{
    console.log("Server is running");
})

app.use("/api/v1/auth", router);
app.use("/api/v1", eventrouter)
app.use("/api/v1", bookingrouter)

export default app;