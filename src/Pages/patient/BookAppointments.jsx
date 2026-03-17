import { useState } from "react";
import API from "../../api/axios";

function BookAppointment(){
    const[date,setDate]=useStae("");
    const[slot,setSlot]=useState("");

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            await API.post("/appointments",{
                appointmentDate:date,
                timeSlot:slot,
            });
            alert("Booked");

        }catch{
            alert("Enter Booking");
        }
    };

    return(
        <div>
            <h4>Book Appointments</h4>
            <form onSubmit={handleSubmit}>
                <input type="date" onChange={(e)=>setDate(e.target.value)}></input>
                <input type="text" placeholder="10:00-10:15" onChange={(e=>setSlot(e.target.value))}></input>
                <button>Book</button>
            </form>
        </div>
    )
}
export default BookAppointment;