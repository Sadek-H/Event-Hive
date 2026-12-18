import type { NextFunction, Request, Response } from "express";
import { bookingService, cancelBookingService, getbookingservice } from "./booking.service.js";

export const bookingController = async (req:Request,res:Response, next: NextFunction)=>{
  try{
            const {event_id, tickets_booked} = req.body
            console.log("event_id:", event_id);
    console.log("tickets_booked:", tickets_booked);
            const attendee_id = Number(res.locals.user.id);
              const result = await bookingService ( event_id, attendee_id,tickets_booked)
               return res.status(201).json({
      success: true,
      message: "Tickets booked successfully",
      data: result
    });
          }
          catch(error){
            next(error)
          }
            
}

export const getbookingcontroller = async(req:Request,res:Response,next:NextFunction)=>{
const attendee_id =  res.locals.user.id
          try{
              const result = await getbookingservice(attendee_id);
               return res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
      data: result
    });
          }
          catch(error){
            next(error)
          }
}

export const cancelBookingController = async (req:Request, res:Response,next:NextFunction) => {
  try {
    const bookid = Number(req.params.id);
    const attendeeid = Number(res.locals.user.id);
    console.log(attendeeid)
   

    const result = await cancelBookingService(
      bookid,
      attendeeid
    );

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: result
    });

  } catch (error: any) {
    if (error.message === "BOOKING_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    if (error.message === "NOT_BOOKING_OWNER") {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to cancel this booking"
      });
    }

    if (error.message === "BOOKING_ALREADY_CANCELLED") {
      return res.status(409).json({
        success: false,
        message: "Booking already cancelled"
      });
    }

    if (error.message === "EVENT_ALREADY_PASSED") {
      return res.status(400).json({
        success: false,
        message: "Cannot cancel booking after event has passed"
      });
    }

    return next(error)
  }
};