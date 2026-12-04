import type { Request, Response } from 'express';
import registerUser, { loginuser } from './auth.service.js';

export const Usercontroller = async (req:Request,res:Response)=>{
      const result = await registerUser(req.body);
      console.log("userdata", result)
     res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: result,
  });
}

export const userlogincontroll =async (req:Request,res:Response)=>{
        const result =await loginuser(req.body)
        console.log("data",result)

        res.status(200).json({
          success: true,
          message: "Login Successful",
          data: result
        })
}