import type { Request, Response } from "express";
import { bookingService, getbookingservice } from "./booking.service.js";

export const bookingController = async (req:Request,res:Response)=>{
          const {event_id, attendee_id, tickets_booked} = req.body
            const result = await bookingService ( event_id, attendee_id,tickets_booked)
             return res.status(201).json({
      success: true,
      message: "Tickets booked successfully",
      data: result
    });
}

export const getbookingcontroller = async(req:Request,res:Response)=>{
const attendee_id =  res.locals.user.id
            const result = await getbookingservice(attendee_id);
               return res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
      data: result
    });
}