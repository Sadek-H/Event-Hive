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

export const updateeventservice =async (id:number,data:any)=>{
      const result = await updateevent(id,data)
      console.log("Service:", result);
       return result ;
}


export const deleteeventService = (id:number)=>{
  const data = eventdelete(id)
  return data;
}