import { RiUserLine } from "react-icons/ri"

const DashboardStatsCard = ({icon, tag, totalNumber, }) => {
  return (
    <>
    <div className=" md:h-40 bg-primary/20 border border-primary/50 shadow-xl transform hover:-translate-y-1 transition-all hover:border-primary hover:shadow-2xl  rounded-lg relative overflow-hidden">
        <div className="h-full w-full flex items-end py-3 md:py-5 px-2">
          <div>
            <h2 className=" text-lg md:text-2xl text-white/80 border-b border-white/50 pb-1 pr-1"> {tag}</h2>
            <p className=" text-lg md:text-2xl text-secondary  ">{totalNumber}</p>
          </div>
          
        </div>
        <div className="absolute top-0 left-0 flex items-center justify-end text-6xl sm:text-5xl md:text-8xl h-full w-full opacity-20">{icon}</div>
      </div>
    </>
  )
}
export default DashboardStatsCard