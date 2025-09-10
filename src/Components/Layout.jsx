import React from 'react'  
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet, useLocation } from 'react-router-dom'


function Layout() {
    const {pathname} = useLocation();
  return (
    <>
    <Navbar/>
    <div className={`min-h-dvh  center ${pathname==="/" || pathname ==="/about"? 'bg-primary':'bg-white'}`}>
        <div className="container pt-40 text-center">
            <Outlet/>
        </div>
    </div>

    <Footer/>
    

    </>
  )
}

export default Layout