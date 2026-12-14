import { Router } from "express";
import { bookingController, getbookingcontroller } from "./booking.controller.js";
import auth from "../../middleware/auth.middleware.js";

const bookingrouter = Router();

bookingrouter.post("/bookings",bookingController)
bookingrouter.get("/bookings",auth,getbookingcontroller)

export default bookingrouter;