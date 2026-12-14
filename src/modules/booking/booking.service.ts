import { Bookingticket, cancelbooking, getbookings } from "./booking.repository.js";


export const bookingService = async(  
    event_id: number,
  attendee_id: number,
  tickets_booked: number)=>{
     
    
  const data = await Bookingticket( event_id, attendee_id, tickets_booked)
  return data ; 

}


export const getbookingservice = async(id:number)=>{
         
      const data = await getbookings(id)
      return data ; 
}

export const cancelBookingService = async (
  bookid: number,
  attendeeid: number
) => {
  const data =  await cancelbooking(bookid, attendeeid);
  return data;
};