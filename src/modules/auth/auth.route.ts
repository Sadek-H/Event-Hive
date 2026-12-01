import { Router } from "express";
import { Usercontroller } from "./auth.controller.js";

const router = Router()

router.post("/users",Usercontroller)

export default router;