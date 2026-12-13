import { Bookingticket } from "./booking.repository.js";

export const bookingService = async(  
    event_id: number,
  attendee_id: number,
  tickets_booked: number)=>{
     
    
  const data = await Bookingticket( event_id, attendee_id, tickets_booked)
  return data ; 

}