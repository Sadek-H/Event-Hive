import type { Request, Response } from "express";
import { bookingService } from "./booking.service.js";

export const bookingController =async (req:Request,res:Response)=>{
          const {event_id, attendee_id, tickets_booked} = req.body
            const result = await bookingService ( event_id, attendee_id,tickets_booked)
             return res.status(201).json({
      success: true,
      message: "Tickets booked successfully",
      data: result
    });
}