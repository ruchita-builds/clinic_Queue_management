import{useEffect,useState} from "react";
import API from "../../api/axios";

function MyAppointments(){
    const[data,setData]=useState([]);

    useEffect(()=>{
        API.get("/appointments/my")
            .then((res)=>setData(res.data));
    },[]);

    return(
        <div>
            <h4>My Appointments</h4>
            {data.map((a)=>(
                <div key={a.id} style={{border:"1px solid #ccc", margin:"10px", padding:"10px"}}>
                    <p>Date:{a.appointmentDate}</p>
                    <p>Slot:{a.timeSlot}</p>
                    <p>Status:{a.status}</p>
                </div>
            ))}
        </div>
    )
}

export default MyAppointments;