import type { Request, Response } from "express";
import { deleteeventService, Eventcreate, geteventservice, geteventserviceid, updateeventservice } from "./event.service.js";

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
    const Id = Number(req.params.id)
      const result = await geteventserviceid(Id);
       if (!result) {
    return res.status(404).json({
      success: false,
      message: "Event not found",
    });
  }

      res.status(200).json({
        success:true,
        message: "Events retrieved successfully",
        data: result
      })
}

export const updateeventcontrol =async (req:Request,res:Response) => {
     const Id = Number(req.params.id);
     const body:any = await(req.body)
     const data = await updateeventservice(Id, body);
     console.log("data",data)
     res.status(200).json({
      success:true,
      message: "Event updated successfully",
      data: data
     })
}

export const deleteeventcontroller = async(req:Request,res:Response)=>{
       const id = Number(req.params.id) ; 
       const data = await deleteeventService(id);
       console.log("data",data)
       res.status(200).json({
        
  "success": true,
  "message": "Event deleted successfully",
  "data": null

       })
}

