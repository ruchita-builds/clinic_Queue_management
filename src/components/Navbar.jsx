import { Container } from "react-bootstrap";
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import {useNavigate} from "react-router-dom";

function MyNavbar(){
    const navigate=useNavigate();
    const user=JSON.parse(localStorage.getItem("user"));

    const handleLogOut=()=>{
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return(
        <Navbar style={{background:"#0f172a"}} variant="dark">
            <Container style={{display:"flex", justifyContent:"space-between"}}>
                <Navbar.Brand >Clinic Managment</Navbar.Brand>
                    <div style={{
                        display:"flex",
                        alignItems:"center",
                        gap:"10px"
                    }}>
                        <span style={{color:"white"}}>
                            {user?.name}
                        </span>

                        <Button variant="outline-light" size="sm" onClick={handleLogOut}>
                            LogOut
                        </Button>
                    </div>
            </Container>
        </Navbar>
    )
}

export default MyNavbar;