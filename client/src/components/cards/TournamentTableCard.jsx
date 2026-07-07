import { RiArrowRightLongLine, RiArrowRightUpLine } from "react-icons/ri"
import { tournamentTableStaticData } from "../../constants/constants"
import {Button} from "../../components/ui/Button"
import { NavLink } from "react-router-dom"

const TournamentTableCard = ({data}) => {
  
  return (
    <div className="bg-primary/20 overflow-auto relative rounded shadow border border-primary/50 h-92">
      <div className="flex justify-between p-3 sticky top-0 left-0 z-10 backdrop-blur-2xl border-b border-white/20 bg-primary/50 ">
        <h2 className="text-xl">Tournaments</h2>
      <div className="flex items-center gap-2 ">
        <button className="text-sm cursor-pointer hover:text-secondary">View more</button> <span className="text-lg"><RiArrowRightLongLine /></span></div>
      </div>

        <div className=" w-full p-3  ">
          <table className="w-full border-collapse ">
            <thead>
              <tr className="text-left px-2 py-5 mt border-b border-white/50">
                {tournamentTableStaticData.map(({id, title})=>(
                  <th key={id} className="pb-5 text-white/70 text-xl">{title}</th>
                ))}
                
              </tr>
            </thead>
            <tbody>
             {data?.map(data=>(
               <tr key={data.title} className="border-b border-white/50 hover:bg-primary/20 px-2 py-5">
                <td className="py-3 px-1 pointer-none:" >{data.title}</td>
                <td >{new Date(data.time).toLocaleString("IN-en").split(' ')[0].split(',')}</td>
                <td >{new Date(data.time).toLocaleString("IN-en").split(' ')[1]}</td>
                <td  ><span className={`${data.status === "Live" ? 'text-green-500 ' : data.status === 'Upcoming' ?  'text-yellow-500 ' : data.status === "Finished" ? 'text-red-500 ' : ""} px-2 py-1 rounded `}>{data.status}</span></td>
                
                <td className=" py-3 text-secondary"> {<NavLink to={`/tournament-page-dashboard/${data._id}`}>
                  <span className="flex items-center gap-1 hover:bg-secondary/20 hover:border hover:border-secondary transition-all w-fit px-2 rounded">View <RiArrowRightUpLine /></span> </NavLink>} </td>
              </tr>
             ))}
              {/* <Button text={(<RiArrowRightUpLine />)}/> */}

              
            </tbody>
          </table>
        </div>

      </div>
  )
}
export default TournamentTableCard