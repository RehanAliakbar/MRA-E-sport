import { useEffect, useState } from "react"
import { getGameParticipant } from "../../services/GameApi"
import { Link, useNavigate, useParams } from "react-router-dom"
import { Button } from "../../components/ui/Button"
import Input from '../../components/ui/Input'
import { searchParticipant } from "../../services/participantsApi"

const ParticipantsName = () => {


  const [loading, setLoading] = useState(false)
  const [uid, setUid] = useState([])
  const [formData, setFormData] = useState({
    uid:""
  })

  const {id} = useParams()
    const navigate = useNavigate()

  const [participants, setParticipants] = useState([])

  const handleChange = (e)=>{
    setFormData({...formData, [e.target.name]:e.target.value})
  }

  const handleClick = async ()=>{
   try{
    setLoading(true)
    if(formData.uid === ""){
      return alert("Please enter UID")
    }
     const res = await searchParticipant(formData)

    setParticipants([res.data.participant])
 
    setLoading(false)
   }catch(error){
    alert(error.response.data.message)
   }finally{
    setLoading(false)
   }


  }

  useEffect(()=>{
    
      setLoading(true)
      try{
        const getParticipants = async ()=>{
      const res = await getGameParticipant(id)
      setParticipants(res.data.participants)
      setLoading(false)
      }
      getParticipants()
      
    }catch(error){
      console.log(error)
    }finally{
      setLoading(false)
    
  }},[id])

  console.log(participants)



  return (
    <section className="min-h-screen w-full p-5 text-text bg-bg
    flex flex-col gap-5 ">
     {
      loading ? (<div className="h-screen flex items-center justify-center">Loading...</div>) : <>
       <div className="flex gap-5">
        <Input
        change={handleChange}
        name={'uid'}
        value={formData.uid}
        type={'text'}
        placeholder={"Search "}
        />
        <Button
        click={handleClick}
        text={"Search"}
        />
      </div>
      {
        participants.map((participant)=>(
          <div 
          key={participant._id}
          className="w-full px-5 py-3 bg-primary/30 rounded-lg  text-sm md:text-m lg:text-xl grid grid-cols-6 items-center gap-2">
        <h2 > {participant.user.username} </h2> 
        <p>{participant.game.title}</p> 
        <p>{participant.gameUID}</p> 
        <p className="text-sm">{ new Date(participant.game.time).toLocaleString("en-IN") }</p> 
        <p>{participant.game.prize}</p>
        <Link to={`/match-participant-profile/user/${participant.user._id}/game/${participant.game._id}`}>
        <Button
        
        text={"Open profile"}/> 
        </Link>
      </div>
        ))
      }
      </>
     }
    </section>
  )
}
export default ParticipantsName