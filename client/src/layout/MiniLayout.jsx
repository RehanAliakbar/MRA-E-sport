import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar/Navbar"

const MiniLayout = () => {
  return (
    <div>
        <Navbar/>
        <Outlet/>
    </div>
  )
}
export default MiniLayout