import dotenv from "dotenv" ;
import path from "path"
dotenv.config({
    path: path.join (process.cwd(),'.env')
})
const config = {
      port: process.env.port || "5000",
      DB_url: process.env.DB_URL as string,
       jwt_secret: process.env.JWT_SECRET as string,
    }

export default config ; 