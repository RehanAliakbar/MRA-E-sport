import { useEffect, useState } from "react";
import Topbar from "../../components/cards/topbar/Topbar";
import { getAllUsers, handleUserState } from "../../services/AuthApi";
import { RiDeleteBinLine, RiPauseLine, RiPencilLine, RiPlayLine } from "react-icons/ri";


const AllUsersPageDashboard = () => {

    const [users, setUsers] = useState(null)

    useEffect(()=>{
        const getUsers = async ()=>{
            const userRes = await getAllUsers()
            setUsers(userRes?.data?.normalUser)
        }
        getUsers()
    },[])
    console.log(users)

  const getStatusColor = (status) => {
    switch (status) {
      case true: return "bg-secondary/20 text-secondary border-secondary/50";
      case "Pending": return "bg-accent/20 text-accent border-accent/50";
      case false: return "bg-text/10 text-text/50 border-text/20";
      default: return "bg-primary/20 text-primary border-primary/50";
    }
  };

  const handleEditClick = ()=>{
    
  }
  const handleUserStateClick = async (id)=>{
    const res = await handleUserState(id)
    console.log(id)
  }
  const handleDeleteClick = ()=>{

  }

  return (
    // ✅ Main Background: --color-bg
    <div className="min-[calc(100vh-80px)] bg-bg text-text">
      
      {/* Topbar Sticky */}
      <div className="sticky top-16 left-0 z-10 bg-bg/80 backdrop-blur-md border-b border-text/10">
        <Topbar />
      </div>

      {/* Main Content */}
      <div className="p-4 md:p-6 lg:p-8">
        {/* ✅ Card Container Background: --color-card */}
        <div className="w-full overflow-x-auto rounded-xl border border-text/10 bg-card/50 shadow-2xl backdrop-blur-sm md:h-100 overflow-auto ">
          
          {/* 🖥️ DESKTOP TABLE */}
          <table className="w-full border-collapse">
            
            {/* Table Head - Mobile pe chhup jayega */}
            <thead className="hidden md:table-header-group bg-bg/80">
              <tr className="border-b border-text/10">
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-text/60">Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-text/60">Email</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-text/60">Wallet</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-text/60">Role</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-text/60">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-text/60">Action</th>
                
              </tr>
            </thead>

            {/* 📱 BODY: Mobile = Card, Desktop = Row */}
            <tbody className="divide-y divide-text/5">
              {users?.map((user) => (
                <tr 
                  key={user._id} 
                  className="block md:table-row rounded-lg md:rounded-none mb-4 md:mb-0 bg-card/40 md:bg-transparent hover:bg-primary/5 transition-all duration-200 border border-white/50 md:border-none shadow-lg md:shadow-none  "
                >
                  {/* data-label se mobile pe label show hoga */}
                  <td data-label="Name" className="block md:table-cell px-6 py-3 md:py-4 text-sm font-medium text-text flex items-center justify-between md:justify-normal before:content-[attr(data-label)] before:block md:before:hidden before:font-semibold before:text-text/60 before:mr-4">
                    {user.username}
                  </td>

                  <td data-label="Email" className="block md:table-cell px-6 py-3 md:py-4 text-sm text-text/80 flex items-center justify-between md:justify-normal before:content-[attr(data-label)] before:block md:before:hidden before:font-semibold before:text-text/60 before:mr-4">
                    {user.email}
                  </td>

                  <td data-label="Wallet" className="block md:table-cell px-6 py-3 md:py-4 text-sm font-semibold text-secondary flex items-center justify-between md:justify-normal before:content-[attr(data-label)] before:block md:before:hidden before:font-semibold before:text-text/60 before:mr-4">
                    {user.wallet}
                  </td>

                  <td data-label="Role" className="block md:table-cell px-6 py-3 md:py-4 text-sm flex items-center justify-between md:justify-normal before:content-[attr(data-label)] before:block md:before:hidden before:font-semibold before:text-text/60 before:mr-4">
                    {/* ✅ Role Badge me PRIMARY color use hua */}
                    <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary border border-primary/30">
                      {user.role}
                    </span>
                  </td>

                  <td data-label="Status" className="block md:table-cell px-6 py-3 md:py-4 text-sm flex items-center justify-between md:justify-normal before:content-[attr(data-label)] before:block md:before:hidden before:font-semibold before:text-text/60 before:mr-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium border ${getStatusColor(user.state)}`}>
                      {user.state === true ? "Active" :"Inactive"}
                    </span>
                  </td>

                  

                  <td data-label="Following" className="block md:table-cell px-6 py-3 md:py-4 text-sm text-text/80 flex items-center justify-between md:justify-normal before:content-[attr(data-label)] before:block md:before:hidden before:font-semibold before:text-text/60 before:mr-4">
                    <div className="flex items-center gap-3">
                        <button
                        onClick={handleEditClick(user._id)}
                        className="p-2 bg-primary/20 border border-primary cursor-pointer text-primary cursor-pointer rounded-full"><RiPencilLine /></button>
                        <button
                        onClick={()=>handleUserStateClick(user._id)}
                        className="p-2 bg-secondary/20 border border-secondary cursor-pointer text-secondary rounded-full">{user.state === true ? <RiPauseLine /> : <RiPlayLine /> }</button>
                        {/* <RiPlayLine /> */}
                        <button
                        onClick={handleDeleteClick(user._id)}
                        className="p-2 bg-accent/20 border border-accent cursor-pointer text-accent rounded-full"><RiDeleteBinLine /></button>
                    </div>
                  </td>

                  
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllUsersPageDashboard;