import { Router } from "express";
import { bookingController, cancelBookingController, getbookingcontroller } from "./booking.controller.js";
import auth from "../../middleware/auth.middleware.js";

const bookingrouter = Router();

bookingrouter.post("/bookings",bookingController)
bookingrouter.get("/bookings",auth,getbookingcontroller)
bookingrouter.patch("/bookings/:id/cancel",auth,cancelBookingController)

export default bookingrouter;