import { useEffect, useState } from "react"
import TournamentsCard from "../../components/cards/TournamentsCard"
// import {tournaments} from '../../constants/tournaments.js' 
import { getGame } from "../../services/GameApi.jsx"
const Tournament = () => {


  
const [loading, setLoading] = useState(false)  
const [tournaments, setTournaments] = useState([])



   const fetchGame = async ()=>{
    try{
      setLoading(true)
      const game = await getGame()

   setTournaments(game.activeGame)

   setLoading(false)
    }catch(err){
      console.log(err)
    }finally{
      setLoading(false)
    }
   }

   useEffect(()=>{
    fetchGame()
   },[])

   

  return (
    
    <div className="max-w-7xl mx-auto p-5 bg-bg">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

      
      
      {
        loading ? (<p>Loading...</p>) : (<>
        {tournaments.map(match=>(
        <TournamentsCard
        key={match._id}  
        title={match.title}
        game={match.gameName}
        mode={match.mode}
        entry={match.entry}
        prize={match.prize}
        img={match.img}
        time={new Date(match.time).toLocaleString("en-IN").split(' ')[1] + " " + new Date(match.time).toLocaleString("en-IN").split(' ')[2] }
        btnText={'Join Now'}
        id={match._id}
        route={`/match-detail/${match._id}`}
        />
      ))}</>)
      }

      </div>
      </div>
  )
  
}
export default Tournament