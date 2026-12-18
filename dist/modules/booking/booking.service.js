import { Bookingticket, cancelbooking, getbookings } from "./booking.repository.js";
export const bookingService = async (event_id, attendee_id, tickets_booked) => {
    const data = await Bookingticket(event_id, attendee_id, tickets_booked);
    return data;
};
export const getbookingservice = async (id) => {
    const data = await getbookings(id);
    return data;
};
export const cancelBookingService = async (bookid, attendeeid) => {
    const data = await cancelbooking(bookid, attendeeid);
    return data;
};
//# sourceMappingURL=booking.service.js.map