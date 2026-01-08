 
import { Outlet } from 'react-router-dom'
import NavBar from './components/Nav/NavBar.jsx'
import Footer from './components/Footer/Footer.jsx'

function Root() {

  return (
   <div>
    <NavBar/>
    <Outlet/>
    <Footer/>
   </div>
  )
}

export default Root
