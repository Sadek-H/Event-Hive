import { pool } from "../../config/db.js";


export const Bookingticket = async (
  event_id: number,
  attendee_id: number,
  tickets_booked: number,
) => {
  
  const event = await pool.query(
    `SELECT * FROM events WHERE id = $1`,
    [event_id],
  );

  const eventdata = event.rows[0];

  if (!eventdata) {
    throw new Error("EVENT_NOT_FOUND");
  }

  console.log("Logged in user ID:", attendee_id);
console.log("Event ID:", event_id);
console.log("Event Organizer ID:", eventdata.organizer_id);

  if (Number(eventdata.organizer_id) === attendee_id) {
    throw new Error("CANNOT_BOOK_OWN_EVENT");
  }

  if (new Date(eventdata.date).getTime() <= Date.now()) {
    throw new Error("EVENT_ALREADY_PASSED");
  }

  if (Number(eventdata.available_seats) < tickets_booked) {
    throw new Error("NOT_ENOUGH_SEATS");
  }

 
  await pool.query(
    `UPDATE events
     SET available_seats = available_seats - $1,
         updated_at = NOW()
     WHERE id = $2`,
    [tickets_booked, event_id],
  );

  
  const total_price = Number(eventdata.price) * tickets_booked;

  
  const booking = await pool.query(
    `INSERT INTO bookings
     (event_id, attendee_id, tickets_booked, total_price, status)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [
      event_id,
      attendee_id,
      tickets_booked,
      total_price,
      "confirmed",
    ],
  );

  return booking.rows[0];
};


export const getbookings = async (id: number) => {
  const result = await pool.query(
    `SELECT
      bookings.id,

      json_build_object(
        'id', events.id,
        'title', events.title,
        'date', events.date,
        'location', events.location
      ) AS event,

      bookings.tickets_booked,
      bookings.total_price,
      bookings.status,
      bookings.created_at

    FROM bookings

    JOIN events
    ON events.id = bookings.event_id

    WHERE bookings.attendee_id = $1

    ORDER BY bookings.created_at DESC`,
    [id],
  );

  return result.rows;
};

export const cancelbooking = async (bookingid: number, attendeeid: number) => {
  const bookdata = await pool.query(
    `
         SELECT bookings.*, events.date AS event_date
          FROM bookings
          JOIN events
          ON events.id = bookings.event_id
          WHERE bookings.id = $1
          
          `,
    [bookingid],
  );
  const booking = bookdata.rows[0];
  if (!booking) {
    throw new Error("BOOKING_NOT_FOUND");
  }
  if (Number(booking.attendee_id) !== attendeeid) {
    throw new Error("NOT_BOOKING_OWNER");
  }

  if (new Date(booking.event_date).getTime() <= Date.now()) {
    throw new Error("EVENT_ALREADY_PASSED");
  }
  if (booking.status === "cancelled") {
  throw new Error("BOOKING_ALREADY_CANCELLED");
}

  await pool.query(
    `
    update bookings set status='cancelled'
    where id = $1
    `,
    [bookingid],
  );

  await pool.query(
    `UPDATE events
     SET available_seats = available_seats + $1
     WHERE id = $2`,
    [booking.tickets_booked, booking.event_id],
  );

  return {
    ...booking,
    status: "cancelled",
  };
};
