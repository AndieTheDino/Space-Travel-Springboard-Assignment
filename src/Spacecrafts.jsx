import { NavLink, Outlet } from "react-router-dom"
import react, {useState, Context} from 'react'
import Ship from "./Ship"
import Construct from "./Construct"
import { useShips } from "./ShipContext"

const Spacecrafts = () => {
  const { shipData, setShipData } = useShips();
  return (
    <div>
      <h2 className="page">Spacecrafts</h2>
      <h2 className="welcome">Here is a list of all available spacecrafts. If you don't like the options, 
      try your hand at building your own! I just hope you went to school for this.
      </h2>
      
      <nav>
        <NavLink to='construct' className='constructTab'>Construct Spacecraft</NavLink>
      </nav>
        <Outlet context={{shipData, setShipData}}/>
        <h2>Available Spacecrafts:</h2>

        {shipData.map(({Name, Capacity}) => <Ship Name={Name} Capacity={Capacity}/>)}
    </div>
  )
}

export default Spacecrafts

