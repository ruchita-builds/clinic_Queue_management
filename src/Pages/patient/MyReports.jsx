import {useEffect,useState} from "react";
import API from "../../api/axios";

function MyReports(){
    const[data,setData]=useState([]);

    useEffect(()=>{
        API.get("/reports/my")
            .then((res)=>setData(res.data));
    },[]);

    return(
        <div>
            <h4>My Prescriptions</h4>
            {data.map((r)=>(
                <div key={r.id}>
                    <p>{r.diagnosis}</p>
                </div>
            ))}
        </div>
    )
}

export default MyReports;