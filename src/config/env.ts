import dotenv from "dotenv" ;
dotenv.config();
const config = {
      port: process.env.port || "5000",
      DB_url: process.env.DB_URL as string,
}

export default config ; 