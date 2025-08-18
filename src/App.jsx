import { createBrowserRouter, Route, NavLink, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import { useState } from 'react'
import { ShipContext } from './ShipContext'
import Home from './Home'
import Spacecrafts from './Spacecrafts'
import RootLayout from './RootLayout'
import Construct from './Construct'
import Planets from './Planets'



const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<RootLayout/>}>
    <Route index element={<Home/>}/>
    <Route path='planets' element={<Planets/>}/>
    <Route path='spacecrafts' element={<Spacecrafts/>}>
          <Route path='construct' element={<Construct />}/>
          </Route>
    </Route>
    
  ) )

const App = () => {
  const [shipData, setShipData] = useState([
    {Name: 'Frontier', Capacity: 69420}
  ])

  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <ShipContext.Provider value={{shipData, setShipData, currentIndex, setCurrentIndex}}>
      <RouterProvider router={router}/>
    </ShipContext.Provider>
  )

}


  
    



export default App
