import { useContext } from "react"
import { AuthContext } from "../../contexts/AuthContext"
import UserProfileCard from "../../components/cards/UserProfileCard"
import { Button } from "../../components/ui/Button"
import { NavLink } from "react-router-dom"
import { RiUserForbidLine, RiVipCrownLine } from "react-icons/ri"

const ParticipantProfile = () => {

  const {user, loading} = useContext(AuthContext)

  return (
    <section >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        
        <div className="h-120">
          <UserProfileCard
           name={user?.username}
        img={user?.img}
        email={user?.email}
        wallet={user?.wallet}
        rank={user?.rank}
        follower={user?.follower}
        following={user?.following}
          />
        </div>
        
        <div className="h-120 overflow-auto md:col-span-2   ">
          <div className="grid-card grid grid-cols-1 md:grid-cols-2 p-3 gap-5  :col-span-2 ">
      <div className=" profileOptionCard">
            <div className="text-6xl text-center flex items-center w-full justify-center mt-5 text-primary/50">
              {<RiVipCrownLine />}
            </div>
            <div className="p-3">
              <p className="mb-3 text-3xl sm:text-2xl "> {"Make Winner"} </p>
             <div className="w-full flex gap-3 justify-center">
              
                 <Button text={"1st Prize"} style={'bg-primary'}/>
                 <Button text={"2nd prize"} style={'bg-primary'}/>
                 <Button text={"3rd-prize"} style={'bg-primary'}/>
             
             </div>
            </div>
          </div>

      <div className=" profileOptionCard">
            <div className="text-6xl text-center flex items-center w-full justify-center mt-5 text-primary/50">
              {<RiVipCrownLine />}
            </div>
            <div className="p-3">
              <p className="mb-3 text-3xl sm:text-2xl "> {"Make Winner"} </p>
             <div className="w-full flex gap-3 justify-center">
              
                 <Button text={"1st Prize"} style={'bg-primary'}/>
                 <Button text={"2nd prize"} style={'bg-primary'}/>
                 <Button text={"3rd-prize"} style={'bg-primary'}/>
             
             </div>
            </div>
          </div>
      <div className=" profileOptionCard">
            <div className="text-6xl text-center flex items-center w-full justify-center mt-5 text-primary/50">
              {<RiUserForbidLine />}
            </div>
            <div className="p-3">
              <p className="mb-3 text-3xl sm:text-2xl "> Block Account </p>
             <div className="w-full flex gap-3 justify-center">
              
                 <Button text={`Block User`} icon={<RiUserForbidLine />} style={'bg-primary'}/>
                 
             
             </div>
            </div>
          </div>
        </div>
        </div>

      </div>
    </section>
  )
}
export default ParticipantProfile