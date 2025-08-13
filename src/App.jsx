import { createBrowserRouter, 
  Route, 
  NavLink, 
  createRoutesFromElements, 
  RouterProvider } from 'react-router-dom'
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
  )
)

const App = () => {
  return (
      <RouterProvider router={router}/>
  )
}

export default App
