import type { Request, Response } from "express";
import { Eventcreate } from "./event.service.js";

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