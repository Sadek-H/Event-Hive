import { pool } from "../../config/db.js";

export const createEvent = async (
  title: string,
  description: string,
  category: string,
  date: string,
  location: string,
  total_seats: number,
  price: number,
 organizer_id: number
) => {
  const data = await pool.query(
    `
            insert into events (title,description,category,date,location,total_seats,available_seats,price,organizer_id)
            values($1,$2,$3,$4,$5,$6,$6,$7,$8)
            returning id, title,description,category,date,location,total_seats,available_seats,price,organizer_id,created_at,updated_at
            `,
    [title, description, category, date, location, total_seats, price,organizer_id],
  );

  return data.rows[0];
};



export const getevents = async ()=>{
  const data = await pool.query(
    `select * from events 
    order by created_at desc`
  )
  console.log("data",data)
  return data.rows;
}
export const geteventsid = async (Id:number )=>{
  const data = await pool.query(
  ` SELECT
    events.id,
    events.title,
    events.description,
    events.category,
    events.date,
    events.location,
    events.total_seats,
    events.available_seats,
    events.price,
    events.organizer_id,
    events.created_at,
    events.updated_at,

    users.id AS organizer_user_id,
    users.name AS organizer_name,
    users.email AS organizer_email

FROM events
JOIN users 
ON events.organizer_id = users.id

WHERE events.id = $1`,
[Id]
  )


  return data.rows[0];
}

