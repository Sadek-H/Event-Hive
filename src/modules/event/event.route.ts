import { Router } from "express";
import { eventControll, geteventcontroll } from "./event.controller.js";
import auth from "../../middleware/auth.middleware.js";

const eventrouter = Router();
eventrouter.post("/events",auth,eventControll)
eventrouter.get("/events", geteventcontroll);
eventrouter.get("/events/:id", geteventcontroll);

export default eventrouter ;