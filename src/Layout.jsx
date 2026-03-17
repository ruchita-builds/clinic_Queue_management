import {Outlet} from "react-router-dom";
import MyNavbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

function Layout(){
    return(
        <>
            <MyNavbar/>

            <div style={{display:"flex",minHeight:"calc(100vh-60px)"    }}>
                <Sidebar/>

                <div style={{flex:"1", padding:"20px",background:"#f4f6f8"}}>
                    <Outlet />
                </div>
            </div>
        </>
    )
}