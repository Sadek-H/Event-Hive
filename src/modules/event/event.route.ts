import { Router } from "express";
import { eventControll } from "./event.controller.js";
import auth from "../../middleware/auth.middleware.js";

const eventrouter = Router();
eventrouter.post("/events",auth,eventControll)
export default eventrouter ;