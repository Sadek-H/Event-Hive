
import type { Request, Response, NextFunction } from "express";
import registerUser, { loginuser } from "./auth.service.js";

export const Usercontroller = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await registerUser(req.body);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const userlogincontroll = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await loginuser(req.body);
    console.log(result)
    return res.status(200).json({
      success: true,
      message: "Login Successful",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
