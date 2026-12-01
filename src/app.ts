import express from 'express';
import router from './modules/auth/auth.route.js';

const app = express();
app.use(express.json())

app.get("/", (req,res)=>{
    console.log("Server is running");
})

app.use("/api/v1/auth", router);

export default app;