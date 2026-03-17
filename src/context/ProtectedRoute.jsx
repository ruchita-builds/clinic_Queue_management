import {useEffect} from "react";
import {Outlet,useNavigate} from "react-router-dom";

function ProtectedRoute(){
    const token=localStorage.getItem("token");
    const navigate=useNavigate();

    useEffect(()=>{
        if(!token){
            navigate("/")
        }

    },[token,navigate]);

    return<Outlet/>;
}
export default ProtectedRoute;