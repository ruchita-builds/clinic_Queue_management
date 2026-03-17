import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import{ BrowserRouter,Route,Routes } from "react-router-dom";
import Login from "./Pages/auth/Login";
import ProtectedRoute from './context/ProtectedRoute';
import MyNavbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import  AdminDashboard from './Pages/admin/dashboard';
import MyUsers from './Pages/admin/MyUsers';
import MyClinic from './Pages/admin/MyClinic';

function App() {

  return (
    <>
    
    <Routes>
      <Route path="/" element={<Login />}></Route>

      <Route element={<ProtectedRoute/>}>
        <Route path="/*"
                element={
                  <>
                  <MyNavbar/>

                  <div style={{display:"flex", minHeight:"100vh", background:"#f4f6f8"}}>
                  <Sidebar/>

                  <div style={{padding:"20px",flex:1}}>
                    <Routes>
                        <Route path="admin"></Route>
                        <Route path="admin/users" element={<MyUsers/>}></Route>
                        <Route path="admin/clinic" element={<MyClinic/>}></Route>
                    </Routes>
                  </div>
                  </div>
                  </>

                }/>  
      </Route>
    </Routes>
  
    </>
  )
}

export default App
