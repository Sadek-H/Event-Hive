import { Pool } from "pg";
import fs from "fs";
import path from "path";
import config from "./index.js";
export const pool = new Pool({
    connectionString: config.DB_url,
});
export const initDB = async () => {
    try {
        await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(200) NOT NULL,
        email VARCHAR(200) UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role VARCHAR(20) DEFAULT 'attendee',
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );


      CREATE TABLE if not exists events (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        category VARCHAR(100) NOT NULL,
        date TIMESTAMPTZ NOT NULL,
        location VARCHAR(255) NOT NULL,
        total_seats INT NOT NULL CHECK (total_seats > 0),
        available_seats INT NOT NULL,
        price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
        organizer_id INT REFERENCES users(id) NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );


        CREATE TABLE IF NOT EXISTS bookings (
    id SERIAL PRIMARY KEY,
    event_id INTEGER NOT null

      REFERENCES events(id) ON DELETE CASCADE,
    attendee_id INTEGER not null
      REFERENCES users(id),
      
    tickets_booked INTEGER NOT NULL
      CHECK (tickets_booked > 0),

    total_price NUMERIC(10,2) NOT NULL,

    status VARCHAR(20) DEFAULT 'confirmed'
      CHECK (status IN ('confirmed', 'cancelled')),

    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
  )
    `);
        console.log("Database connected successfully");
        console.log("Tables initialized successfully");
    }
    catch (error) {
        console.log("Database initialization failed", error);
        process.exit(1);
    }
};
//# sourceMappingURL=db.js.map