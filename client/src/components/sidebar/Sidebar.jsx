import { HiMenu, HiX } from "react-icons/hi"
import { sidebarInfo } from "../../constants/constants"
import { NavLink } from "react-router-dom"

const Sidebar = ({isOpen, isVisible, handleClose, isMObileSidebarOpen, handleMobileSidebarClick}) => {

    

  return (
    <>
    <aside className={` bg-primary/20 p-5 min-h-[calc(100vh-65px)] transition-all  md:fixed overflow-hidden top-16 left-0 ${isOpen ? "w-60" : ''}  hidden md:block `}>
    
          <div className="flex justify-between items-center text-xl "><span className={`${!isOpen ? 'hidden' : ""}`}>Admin</span>  <button className="cursor-pointer hover:bg-primary/20 text-2xl rounded-full p-2 hidden md:block"
          onClick={()=>handleClose()}
          > {isOpen ? (<HiX />) : (<HiMenu />) } </button></div>
    
        <div className="flex flex-col gap-2">
           <ul >
            {sidebarInfo.map((item)=>(
              <NavLink key={item.id} to={item.path}>
                <li key={item.id} className=" dashboard-li"><p className="dashboard-a"><span className="">{item.icon}</span> <span className={`${!isOpen ? 'hidden' : ""}`}>{item.content}</span></p></li>
              </NavLink>
            ))}
          </ul>
        </div>
    
          </aside>

          <div className={`h-full w-full absolute z-20 bg-primary/20 backdrop-blur-lg ${!isMObileSidebarOpen ? 'hidden' :"" }`} onClick={()=>handleMobileSidebarClick()}>
                <div className="h-full w-full bg-bg/70"></div>
                </div>
                <aside className={`w-72 bg-primary/20 text-white absolute h-full z-50 p-5 transform -translate-x-200 transition-all duration-500 ${isMObileSidebarOpen ? 'translate-x-0 ' : ""}`}>
          
              <ul>
                 {sidebarInfo.map((item)=>(
                    <NavLink key={item.id}  to="/login">
                      <li className=" dashboard-li"><p className="dashboard-a"><span className="">{item.icon}</span> <span >{item.content}</span></p></li>
                    </NavLink>
                  ))}
                </ul>
          
                </aside>
    </>
  )
}
export default Sidebar