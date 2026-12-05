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
export const geteventsid = async ()=>{
  const data = await pool.query(
    `select * from events 
    where id = $1`
  )
  console.log("data",data)
  return data.rows;
}

