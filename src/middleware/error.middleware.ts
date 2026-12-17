import type { NextFunction, Request, Response } from "express";

export const errorMiddleware = (req:Request, res:Response, next:NextFunction, err:Error)=>{
    console.log(err)
    return res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
}