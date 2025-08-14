import { createBrowserRouter, Route, NavLink, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import { useState } from 'react'
import { ShipContext } from './ShipContext'
import Home from './Home'
import Spacecrafts from './Spacecrafts'
import RootLayout from './RootLayout'
import Construct from './Construct'
import Planets from './Planets'


const App = () => {
  const [shipData, setShipData] = useState([
    {Name: 'Frontier', Capacity: 69420}
  ])

  

  return (
    
    const router = createBrowserRouter(
    createRoutesFromElements(
     <ShipContext.Provider value={{shipData, setShipData}}>
       <Route path='/' element={<RootLayout/>}>
       <Route index element={<Home/>}/>
       <Route path='planets' element={<Planets/>}/>
       <Route path='spacecrafts' element={<Spacecrafts/>}>
          <Route path='construct' element={<Construct />}/>
          </Route>
        </Route>
    </ShipContext.Provider>
  )
  )
      <RouterProvider router={router}/>
    
  )
}







export default App
