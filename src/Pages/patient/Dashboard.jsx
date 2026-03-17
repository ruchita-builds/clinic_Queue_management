function Dashboard(){
    const user=JSON.parse(localStorage.getItem("user"));

    return(
        <div>
            <h3>Welcome{user?.name}</h3>
            <p>Manage Your Appointments Easily</p>
        </div>
    )
}

export default Dashboard;