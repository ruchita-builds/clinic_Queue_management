import {useEffect,useState} from "react";
import API from "../../api/axios";

function MyClinic(){
    const[data,setData]=useState([]);

    useEffect(()=>{
        API.get("/admin/clinic")
            .then((res)=>setData(res.data));
    },[]);

    return(
        <div>
            <h4>My Clinic</h4>
            {data &&(
                <>
                    <p>Name:{data.name}</p>
                    <p>Code:{data.code}</p>
                </>
            )}
        </div>
    )
}

export default MyClinic;