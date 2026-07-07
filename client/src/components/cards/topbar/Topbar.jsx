import { useContext } from "react"
import { HiMenu } from "react-icons/hi"
import { RiArrowDownSLine, RiMailLine, RiNotification3Line, RiSearchLine } from "react-icons/ri"
import { AuthContext } from "../../../contexts/AuthContext"

const Topbar = () => {
  const {user} = useContext(AuthContext)
    const name = user?.username.split(' ')[0] + ' ' + user.username.split(' ')[1]
  return (
    <>
       <div className="py-4 px-3 bg-primary/20 flex justify-between items-center">
             <div className="flex gap-3">
               <button className="md:hidden text-3xl cursor-pointer rounded-full p-1 hover:bg-primary/20 " 
               onClick={()=>handleMobileSidebarOpen()}
               >
                 <HiMenu />
               </button>
               <div className="flex items-center gap-2 bg-primary/20 px-2 rounded-lg  border border-primary/80 shadow">
       
               <RiSearchLine />
               <input type="text"  id="" className="px-1 py-2 outline-0 border-0" placeholder="Search . . . "  />
             </div>
             </div>
             {/* Top bar right side */}
           <div className="flex items-center gap-5 text-2xl pr-5">
             <span className="hidden md:flex gap-5">
               <RiNotification3Line />
             <RiMailLine />
             </span>
             <div className="flex items-center gap-2">
               <div className="h-8 w-8 rounded-full transform transition-all duration-300 cursor-pointer hover:scale-105 border border-primary hover:rotate-15">
                 <img src={user?.img} alt={name} className="object-fill bg-cover h-full rounded-full" />
               </div>
             <p className="font-light flex items-center text-xl"><span className="hidden md:block"> {name} </span> <span className="text-3xl items-center cursor-pointer translate transition inline-block hover:translate-y-0.5 "> <RiArrowDownSLine /></span></p> 
             </div>
           </div>
           </div> 
    </>
  )
}
export default Topbar