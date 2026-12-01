import { Pool } from "pg";
import config from "./index.js";

 export  const pool = new Pool({
        connectionString : config.DB_url
    })



 export const initDB = async () => {
  try {
    await pool.query("SELECT NOW()");
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Database connection failed", error);
    process.exit(1);
  }
};

