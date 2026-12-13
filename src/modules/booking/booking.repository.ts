import { pool } from "../../config/db.js";

export const Bookingticket = async (
  event_id: number,
  attendee_id: number,
  tickets_booked: number,
) => {
  const event = await pool.query(
    `
              select * from events where id = $1 
            
            
            `,
    [event_id],
  );
  console.log("event_id:", event_id);
console.log("eventData:", event.rows);
  const eventdata = event.rows[0];

  if (!eventdata) {
    throw new Error("EVENT_NOT_FOUND");
  }

  // if (Number(eventdata.organizer_id) === attendee_id) {
  //   throw new Error("CANNOT_BOOK_OWN_EVENT");
  // }
  if (new Date(eventdata.date).getTime() <= Date.now()) {
    throw new Error("EVENT_ALREADY_PASSED");
  }

  if (Number(eventdata.available_seats) < tickets_booked) {
    throw new Error("NOT_ENOUGH_SEATS");
  }
   // Decrease available seats
    await pool.query(
      `UPDATE events
       SET available_seats = available_seats - $1,
           updated_at = NOW()
       WHERE id = $2`,
      [tickets_booked, event_id]
    );
  //create booking
  const booking = await pool.query(
    `insert into bookings (event_id,attendee_id,tickets_booked,total_price)
    values($1,$2,$3,$4)
    returning *`,
    [event_id, attendee_id, tickets_booked, eventdata.price],
  );

  return booking.rows[0];
};
