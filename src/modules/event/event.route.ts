import { Router } from "express";
import { deleteeventcontroller, eventControll, geteventcontroll, geteventcontrollid, updateeventcontrol } from "./event.controller.js";
import auth from "../../middleware/auth.middleware.js";

const eventrouter = Router();
eventrouter.post("/events",auth,eventControll)
eventrouter.get("/events", geteventcontroll);
eventrouter.get("/events/:id", geteventcontrollid);
eventrouter.patch("/events/:id", updateeventcontrol);
eventrouter.delete("/events/:id", deleteeventcontroller);

export default eventrouter ;