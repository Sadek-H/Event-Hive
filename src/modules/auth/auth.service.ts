import bcrypt from "bcrypt"
import createUser, { loggedInuser } from "./auth.repository.js";

const registerUser = async(data:{name:string,email:string,password:string,role:string})=>{
    const {name,email,password,role} = data
      const hashpasswored = await bcrypt.hash(password,10)
      const user = await createUser(name,email,hashpasswored,role)
      return user ;   
}

export const loginuser =async (data:{email:string,password:string})=>{
      const {email,password} = data;
    //  const hashpassword = 
      const user =await loggedInuser(email);
      return user ;
}

export default registerUser ; 