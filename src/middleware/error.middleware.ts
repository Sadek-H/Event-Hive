import type { NextFunction, Request, Response } from "express";

export const errorMiddleware = ( err:Error,req:Request, res:Response, next:NextFunction)=>{
    console.log(err)
    return res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
}