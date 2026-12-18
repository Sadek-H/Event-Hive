import { Router } from "express";
import { deleteeventcontroller, eventControll, geteventcontroll, geteventcontrollid, updateeventcontrol } from "./event.controller.js";
import auth from "../../middleware/auth.middleware.js";
import { Rolecheck } from "../../middleware/Rolecheck.middleware.js";
const eventrouter = Router();
eventrouter.post("/events", auth, Rolecheck, eventControll);
eventrouter.get("/events", geteventcontroll);
eventrouter.get("/events/:id", geteventcontrollid);
eventrouter.patch("/events/:id", auth, Rolecheck, updateeventcontrol);
eventrouter.delete("/events/:id", auth, Rolecheck, deleteeventcontroller);
export default eventrouter;
//# sourceMappingURL=event.route.js.map