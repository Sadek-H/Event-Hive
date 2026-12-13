import { Router } from "express";
import { bookingController } from "./booking.controller.js";

const bookingrouter = Router();

bookingrouter.post("/bookings",bookingController)

export default bookingrouter;