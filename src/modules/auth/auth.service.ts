import bcrypt from "bcrypt"
import createUser from "./auth.repository.js";

const registerUser = async(data:{name:string,email:string,password:string,role:string})=>{
    const {name,email,password,role} = data
      const hashpasswored = await bcrypt.hash(password,10)
      const user = await createUser(name,email,hashpasswored,role)
      return user ;   
}

export default registerUser ; 