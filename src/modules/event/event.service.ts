import { createEvent, eventdelete, getevents, geteventsid, updateevent } from "./event.repository.js";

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


export const geteventserviceid = async(Id:number)=>{
     const events = await geteventsid(Id);
      if (!events) {
    return null;
  }
     const {organizer_user_id,organizer_name,organizer_email,...data} = events
     return {
          ...data,
          organizer: {
      id: organizer_user_id,
      name: organizer_name,
      email: organizer_email,
    },
     } ;
}

export const updateeventservice =async (id:number,data:any,organizer_id:number)=>{
  const result = await updateevent(id,data)
  const event = await geteventserviceid(id)
  console.log(event)
      if (Number(event.organizer_id) !== organizer_id) {
         throw new Error("NOT_EVENT_OWNER");
}
      console.log("Service:", result);
       return result ;
}


export const deleteeventService = async (id:number,organizer_id:number)=>{
  const event = await geteventserviceid(id)
   if (Number(event.organizer_id) !== organizer_id) {
         throw new Error("NOT_EVENT_OWNER");
}

  const data = eventdelete(id)
  return data;
}