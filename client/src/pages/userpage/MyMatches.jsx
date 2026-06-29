import { useContext } from "react"
import { useState } from "react"
import {AuthContext} from "../../contexts/AuthContext"
import { getMyMatches } from "../../services/GameApi"
import { useEffect } from "react"

const MyMatches = () => {
  const {user, loading} = useContext(AuthContext)
  const [matches, setMatches] = useState([])
  useEffect(()=>{
    const getMatches = async ()=>{
    const res = await getMyMatches()
    setMatches(res.data.games)
  }

  getMatches()
  },[])
  console.log(new Date(matches[0]?.game.time).toLocaleString("en-IN"))
  
  return (
    <section>
        <div className="bg-primary/20 w-full md:w-[80%] m-auto min-h-[calc(100vh-120px)] rounded-lg p-5 border border-primary/80 shadow-2xl relative">
          {
         matches.length === 0 ? (<>
         <div className="w-full h-full flex items-center justify-center"> 
          <h2 className="text-2xl md:text-3xl text-text/50 border-b pb-3">You have not joined any matches</h2>
         </div>
         </>) : 
          matches.map(match=>(
            <div key={match._id} className="w-full mt-5 rounded-lg shadow-2xl border border-white/20 bg-primary/20 p-3 md:h-20 gap-3 grid grid-cols-1 md:grid-cols-4">
          <div className="joinedMatchInfo text-secondary "> {match.game.title} </div>
          <div className="joinedMatchInfo">Entry fee <span>{match.game.entry}</span> rs  </div>
          <div className="joinedMatchInfo"> prize <span> {match.game.prize}</span> </div>
          <div className="joinedMatchInfo"> time <span> {new Date(match.game.time).toLocaleString('en-IN').split(' ')[1] + new Date(match.game.time).toLocaleString('en-IN').split(' ')[2]}</span> </div>
            </div>
          ))
          }
        </div>
    </section>
  )
}
export default MyMatches