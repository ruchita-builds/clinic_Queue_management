import {useEffect,useState} from "react";
import API from "../../api/axios";

function MyUsers(){
    const[users,setUsers]=useState([]);
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[role,setRole]=useState("patient");

    const getUsers=()=>{
        API.get("/admin/users")
            .then((res)=>setUsers(res.data))
            .catch(()=>alert("Error fetching USers"));
    }
    useEffect(()=>{
        getUsers();
    },[]);

    const handleAddUser= async(e) =>{
        e.preventDefault();

        try{
            await API.post("/admin/users",{
                name,
                email,
                password,
                role,
            });

            alert("User Added")

            setName("");
            setEmail("");
            setPassword("");
            setRole("patient");

            getUsers();
        }catch(err){
            alert("Error while adding users");
        }
    };

    const handleDelete= async(id)=>{
        try{
            await API.delete(`/admin/users/${id}`);
            alert("Deleted");   
            getUsers();
        }
        catch{
            alert("DElete failed");
        }
    };

    return(
        <div style={{padding:"20px"}}>
            <h4>My Users</h4>

            <form onSubmit={handleAddUser} style={{marginBottom:"20px"}}>
                <input 
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                />

                <input 
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                />

                <input 
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                />

                <select value={role} onChange={(e)=>setRole(e.target.value)}>
                    <option value="patient">Patient</option>
                    <option value="doctor">Doctor</option>  
                    <option value="receptionist">Receptionist</option> 
                </select> 


               <button type="submit">Add User</button>
         </form>
        
        <table border="1" cellPadding="10">
            <thead>
                <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Action</th>
                </tr>
            </thead>

            <tbody>
            {users.map((u) =>(
                <tr key={u.id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.role}</td>
                    <td>
                        <button onClick={()=>handleDelete(u.id)}>
                            Delete
                        </button>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
        </div>
       
    )
}

export default MyUsers;