import type { Request, Response } from "express";
import { Eventcreate, geteventservice, geteventserviceid } from "./event.service.js";

export const eventControll = async(req:Request,res:Response)=>{
         const organizer_id = res.locals.user.id;
        const result = await Eventcreate(req.body,organizer_id)
       console.log("event",result)
        res.status(201).json({
            success:true,
            message: "Event created successfully ",
            data: result
        })
}

export const geteventcontroll = async(req:Request,res:Response)=>{
      const result = await geteventservice();
      res.status(200).json({
        success:true,
        message: "Events retrieved successfully",
        data: result
      })
}
export const geteventcontrollid = async(req:Request,res:Response)=>{
      const result = await geteventserviceid();
      res.status(200).json({
        success:true,
        message: "Events retrieved successfully",
        data: result
      })
}