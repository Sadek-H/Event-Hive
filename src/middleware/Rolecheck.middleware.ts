import type { NextFunction, Request, Response } from "express";

export const Rolecheck = (req:Request,res:Response,next:NextFunction) =>{
    if(res.locals.user.role !== 'organizer'){
        return res.status(403).json({
      success: false,
      message: "Only organizers can perform this action"
    });
    }
    next();
}