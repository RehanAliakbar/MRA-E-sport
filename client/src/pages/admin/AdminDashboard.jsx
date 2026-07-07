import { useContext, useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import {
  RiArrowDownSLine,
  RiArrowRightLongLine,
  RiDashboard2Line,
  RiGamepadLine,
  RiMailLine,
  RiMoneyRupeeCircleLine,
  RiNotification3Line,
  RiSearchLine,
  RiSettingsLine,
  RiUser2Line,
  RiUserLine,
} from "react-icons/ri";
import {
  dashboardStatsCardStaticData,
  sidebarInfo,
  tournamentTableStaticData,
} from "../../constants/constants";
import { AuthContext } from "../../contexts/AuthContext";
import TournamentTableCard from "../../components/cards/TournamentTableCard";
import UserTableCard from "../../components/cards/UserTableCard";
import TournamentsChart from "../../components/Charts/TournamentsChart";
import Sidebar from "../../components/sidebar/Sidebar";
import DashboardStatsCard from "../../components/cards/DashboardStatsCard";
import Topbar from "../../components/cards/topbar/Topbar";
import { getGame } from "../../services/GameApi";
import { getAllUsers } from "../../services/AuthApi";

const AdminDashboard = () => {
  const { user} = useContext(AuthContext);

 
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)
  const [users, setUsers] = useState(null)
  const [isVisible, setVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(true);

   useEffect(() => {
  const getData = async () => {
    setLoading(true)
    try {
      const resGames = await getGame()
      const resUser = await getAllUsers()
      setData(resGames.games)
      setUsers(resUser.data.normalUser)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }
  getData()
}, [])



  const handleClose = () => {
    setIsOpen((prev) => !prev);
  };

  const [isMObileSidebarOpen, setIsMObileSidebarOpen] = useState(false);
  const handleMobileSidebarOpen = () => {
    setIsMObileSidebarOpen(true);
    document.documentElement.classList.add("overflowHidden");
  };

  const handleMobileSidebarClick = () => {
    setIsMObileSidebarOpen(false);
    document.documentElement.classList.remove("overflowHidden");
  };

  return (
    <>
    {
      !loading ? (<>
      <div className="min-h-[calc(100vh-65px)] flex relative  ">
      <Sidebar
        isOpen={isOpen}
        isVisible={isVisible}
        handleClose={handleClose}
        isMObileSidebarOpen={isMObileSidebarOpen}
        handleMobileSidebarClick={handleMobileSidebarClick}
      />


      <div className={`w-full  space-y-2 ${isOpen ? "md:ml-60" : "md:ml-20"}`}>

        <Topbar  />
        

        {/* Main Content */}

        <div className="w-full p-5 space-y-5 ">
          <div className="w-full overflow-hidden py-1  grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-4 gap-3 ">
            {dashboardStatsCardStaticData.map(({ id, tag, icon }) => (
              <DashboardStatsCard
                key={id}
                icon={icon}
                tag={tag}
                totalNumber={data?.length}
              />
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2  gap-5">
            <TournamentTableCard data={data}  />
            <UserTableCard data={users} />
          </div>
        </div>
      </div>
    </div>
      </>) : (<>
      <div className="h-screen flex items-center justify-center w-full bg-accent"> 
        <p>Loading ...</p>
      </div>
      </>)
    }
    </>
  );
};
export default AdminDashboard;
