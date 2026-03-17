import {Nav} from "react-bootstrap";
import {Link} from "react-router-dom";

function Sidebar(){
    const user=JSON.parse(localStorage.getItem("user"));

    return(
        <div style={{
            width:"220px",
            height:"100vh",
            backgroundColor:"#1e293b",
            color:"white",
            padding:"20px"
        }}>
            <h5 style={{marginBottom:"30px"}}>Menu</h5>

            <Nav className="flex-column">
                {user?.role==="patient" && (
                    <>
                         <Nav.Link as={Link} to="/patient" >Dashboard</Nav.Link>
                         <Nav.Link as={Link} to="/patient/book">Book Appointment</Nav.Link>
                         <Nav.Link as={Link} to="/patient/appointments">MY Appointments</Nav.Link>
                         <Nav.Link as={Link} to="/patient/prescriptions">My Prescriptions</Nav.Link>
                         <Nav.Link as={Link} to="/patient/reports">My Reports</Nav.Link>
                    </>
                )}

                 {user?.role==="admin" && (
                    <>
                         <Nav.Link as={Link} to="/admin" style={{color:"white", marginBottom:"10px", padding:"8px", borderRadius:"5px", display:"block",width:"100%"}}>Dashboard</Nav.Link>
                         <Nav.Link as={Link} to="/admin/clinic" style={{color:"white", marginBottom:"10px", padding:"8px", borderRadius:"5px",display:"block",width:"100%"}}>My clinic</Nav.Link>
                         <Nav.Link as={Link} to="/admin/Users" style={{color:"white", marginBottom:"10px", padding:"8px", borderRadius:"5px",display:"block",width:"100%"}}>MY Users</Nav.Link>
                    </>
                )}

                 {user?.role==="doctor" && (
                    <>
                         <Nav.Link as={Link} to="/doctor">Dashboard</Nav.Link>
                         <Nav.Link as={Link} to="/doctor/queue">Today's Queue</Nav.Link>
                         <Nav.Link as={Link} to="/doctor/prescriptions">Add prescriptions</Nav.Link>
                         <Nav.Link as={Link} to="/doctor/report">Add Report</Nav.Link>
                    </>
                )}

                 {user?.role=="receptionist" && (
                    <>
                         <Nav.Link as={Link} to="/receptionist">Dashboard</Nav.Link>
                         <Nav.Link as={Link} to="/receptionist/queue">Today's Queue</Nav.Link>
                         <Nav.Link as={Link} to="/receptionist/tv">TV Display</Nav.Link>
                    </>
                )}
            </Nav>
        </div>
    )
}

export default Sidebar;