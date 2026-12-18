import { pool } from "../../config/db.js";
const createUser = async (name, email, password, role) => {
    const result = await pool.query(`
                 insert into users (name,email,password,role)
                 values ($1, $2, $3 , $4) 
                 returning id, name , email , password , role ,created_at, updated_at
             
             
             
             `, [name, email, password, role]);
    return result.rows[0];
};
export const loggedInuser = async (email) => {
    const data = await pool.query(`SELECT * FROM users WHERE email = $1`, [email]);
    return data.rows[0];
};
export default createUser;
//# sourceMappingURL=auth.repository.js.map