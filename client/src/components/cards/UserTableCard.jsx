import { RiArrowRightLongLine } from "react-icons/ri"
import { tournamentTableStaticData, userTableStaticData } from "../../constants/constants"
import { NavLink } from "react-router-dom"

const UserTableCard = ({data}) => {

  return (
    <div className="bg-primary/20 overflow-auto relative rounded shadow border border-primary/50 h-92">
      <div className="flex justify-between p-3 sticky top-0 left-0 z-10 backdrop-blur-2xl border-b border-white/20 bg-primary/50 ">
        <h2 className="text-xl">Users</h2>
      <NavLink to={'/get-all-users-dashboard'} className="flex items-center gap-2 ">
        <button className="text-sm cursor-pointer hover:text-secondary">View more</button> <span className="text-lg"><RiArrowRightLongLine /></span></NavLink>
      </div>

        <div className=" w-full p-3  ">
          <table className="w-full border-collapse ">
            <thead>
              <tr className="text-left px-2 py-5 mt border-b border-white/50">
                {userTableStaticData.map(({id, title})=>(
                  <th key={id} className="pb-5 text-white/70 text-xl">{title}</th>
                ))}
                
              </tr>
            </thead>
            <tbody>
             {data?.map(data=>(
               <tr key={data.username} className="border-b border-white/50 hover:bg-primary/20 px-2 py-5">
                <td className="py-3 px-1 font-semibold text-slate-300" >{data.username}</td>
                <td className="text-md py-3" >{data.email}</td>
                
                <td className="text-md py-3 pl-1">{data.role}</td>
                <td className={`text-md py-3 pl-1 ${data.state === true ? "text-green-500" : "text-red-500"}`}>{data.state === true ? "Active" : "inactive"}</td>
              </tr>
             ))}
              

              
            </tbody>
          </table>
        </div>

      </div>
  )
}
export default UserTableCard