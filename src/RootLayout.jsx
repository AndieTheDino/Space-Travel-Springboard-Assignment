import { NavLink, Outlet } from "react-router-dom"
import { useState } from 'react'

const RootLayout = () => {
  return (
    <div>
        <header>
            <nav>
             <h1>Space Travel Simulator</h1>
             <NavLink to='/'>Home</NavLink>
             <NavLink to='spacecrafts'>Spacecrafts</NavLink>
             <NavLink to='planets'>Planets</NavLink>
            </nav>
        </header>

        <main>
            <Outlet/>
        </main>
    </div>
  )
}

export default RootLayout
