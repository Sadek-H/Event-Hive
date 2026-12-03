import { Router } from "express";
import { Usercontroller, userlogincontroll } from "./auth.controller.js";

const router = Router()

router.post("/signup",Usercontroller)
router.get("/login",userlogincontroll)

export default router;