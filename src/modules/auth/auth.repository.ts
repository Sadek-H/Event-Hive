import { pool } from "../../config/db.js";

 const createUser = async(name:string, email:string, password: string, role:string)=>{
       const result = await pool.query(
             `
                 insert into users (name,email,password,role)
                 values ($1, $2, $3 , $4) 
                 returning id, name , email , password , role ,created_at, updated_at
             
             
             
             ` ,
             [name,email,password,role]
       )
       return result.rows[0];
 } 

 export const loggedInuser =async (email:string)=>{
         const data = await pool.query(
            `SELECT * FROM users WHERE email = $1`,
            [email]
         )
         return data.rows[0]
 }
 export default createUser ;  