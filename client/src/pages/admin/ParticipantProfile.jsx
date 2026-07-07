import { useContext, useEffect, useState } from "react"
import { AuthContext } from "../../contexts/AuthContext"
import UserProfileCard from "../../components/cards/UserProfileCard"
import { Button } from "../../components/ui/Button"
import { NavLink, useParams } from "react-router-dom"
import { RiDeleteBin5Line, RiPencilLine, RiUserForbidLine, RiVipCrownLine } from "react-icons/ri"
import { getSingleParticipant } from "../../services/participantsApi"

const ParticipantProfile = () => {

  const params = useParams()
  const id = params.id
  const gameId = params.gameId
  const {user} = useContext(AuthContext)
  const [loading, setLoading] = useState(false)

  const [participant, setParticipant] = useState(null)
  const [wallet, setWallet] = useState(null)

  useEffect(()=>{
    const getParticipant = async ()=>{
      try{
        setLoading(true)
        const res = await getSingleParticipant(id, gameId)
      
      setParticipant(res.data.participant.user)
      setWallet(res.data.participant.user)
      setLoading(false)
      }catch(err){
        console.log(err.response.data.message)
      }finally{
        setLoading(false)
      }
    }
    getParticipant()
    
  },[id, gameId])
  console.log(participant)
 



  return (
    <section >
      {
        loading ? (<><p>Loading ....</p></>) : (<>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        
        <div className="h-120">
          <UserProfileCard
           name={participant?.username}
        img={participant?.img}
        email={participant?.email}
        wallet={participant?.wallet }
        rank={participant?.rank}
        follower={participant?.state ? "Active" : "Blocked" }
        following={participant?.role }
          />
        </div>
        
        <div className="h-120 overflow-auto md:col-span-2   ">
          <div className="grid-card grid grid-cols-1 md:grid-cols-2 p-3 gap-5  :col-span-2 ">
      <div className=" profileOptionCard flex-wrap">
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
              {<RiPencilLine />}
            </div>
            <div className="p-3">
              <p className="mb-3 text-3xl sm:text-2xl "> {"Make Winner"} </p>
             <div className="w-full flex gap-3 justify-center">
              
                 <Button text={"Edit User" } style=
                 {'bg-primary'}
                 icon={<RiPencilLine />}
                 />
                 
             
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
              
                 <Button text={participant?.state ? "Suspend user" : "Unsuspend user" } icon={<RiUserForbidLine />} style={'bg-primary'}/>
                 
             
             </div>
            </div>
          </div>
          
      <div className=" profileOptionCard">
            <div className="text-6xl text-center flex items-center w-full justify-center mt-5 text-primary/50">
              {<RiDeleteBin5Line />}
            </div>
            <div className="p-3">
              <p className="mb-3 text-3xl sm:text-2xl "> Block Account </p>
             <div className="w-full flex gap-3 justify-center">
              
                 <Button text={'Delete User'} icon={<RiDeleteBin5Line />} style={'bg-primary'}/>
                 
             
             </div>
            </div>
          </div>

        </div>
        </div>

      </div>
        </>)
      }
    </section>
  )
}
export default ParticipantProfile