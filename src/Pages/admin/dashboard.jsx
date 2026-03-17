function AdminDashboard(){
    const user=JSON.parse(localStorage.getItem("user"));

    return(
        <div style={{padding:"20px"}}>
            <h3>Welcome ADMIN</h3>

            <p><b>Name:</b>{user?.name}</p>
            <p><b>Clinic:</b>{user?.clinicname}</p>
        </div>
    )
}

export default AdminDashboard;