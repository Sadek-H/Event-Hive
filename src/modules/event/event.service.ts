import { createEvent, getevents, geteventsid } from "./event.repository.js";

export const Eventcreate =async (
    data:{
       title:string,description:string,category:string,date:string,location:string,total_seats: number, price: number
     },organizer_id:number)=>{

     
      const {title,description,category,date,location,total_seats,price} = data ;
      const result = await createEvent(title,description,category,date,location,total_seats,price,organizer_id)
      return result ;

    }

export const geteventservice = async()=>{
     const events = await getevents();
     return events ;
}
export const geteventserviceid = async()=>{
     const events = await geteventsid();
     return events ;
}