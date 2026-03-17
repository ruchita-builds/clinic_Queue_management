import {useEffect,useState} from "react";
import API from "../../api/axios";

function MyPrescriprions(){
    const[data,setData]=useState([]);

    useEffect(()=>{
        API.get("/prescriptions/my")
            .then((res)=>setData(res.data));
    },[]);

    return(
        <div>
            <h4>My Prescriptions</h4>
            {data.map((p)=>(
                <div key={p.id}>
                    <p>{p.notes}</p>
                </div>
            ))}
        </div>
    )
}

export default MyPrescriprions;