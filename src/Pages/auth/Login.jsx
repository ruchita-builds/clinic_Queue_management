import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import API from "../../api/axios";
import{useNavigate} from "react-router-dom";


function Login() {
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const navigate=useNavigate();

    const handleSubmit= async (e)=>{
        e.preventDefault();

        try{
            const res=await API.post("/auth/login",{
                email,
                password,
            });

            localStorage.setItem("token",res.data.token);
            localStorage.setItem("user",JSON.stringify(res.data.user));

            const role=res.data.user.role;
            if(role==="admin") navigate("/admin");
            else if(role==="patient") navigate("/patient");
            else if(role==="doctor") navigate("/doctor")
            else if(role==="receptionist") navigate("/receptionist");

        }catch(err){
            alert("Invalid login");
        }
    };

  return (
    <div style={{
        height:"100vh",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
       
    }}>
    
    <div style={{
        width:"360px",
        padding:"25px",
        backgroundColor:"#fff",
        borderRadius:"10px",
        boxShadow:"0 2px 10px rgba(0,0,0,0.1)",
    }}>
    <h3 style={{textAlign:"center",marginBottom:"20px"}}> Clinic Login</h3>
    <Form onSubmit={handleSubmit} style={{width:"300px", margin:"auto", marginTop:"100px"}}>
  

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label style={{marginBottom:"5px"}}>Email address</Form.Label>
            <Form.Control 
            type="email" 
            placeholder="Enter email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
             />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label style={{marginBottom:"5px"}}>Password</Form.Label>
            <Form.Control 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            />
      </Form.Group>
      
      <Button variant="primary" type="submit" style={{width:"50%" , marginTop:"10px"}}>
        Submit
      </Button>
    </Form>
    </div>
    </div>
  );
}

export default Login;