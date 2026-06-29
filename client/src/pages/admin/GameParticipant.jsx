import { useEffect, useState } from 'react'
import TournamentsCard from '../../components/cards/TournamentsCard'
import { getGame } from '../../services/GameApi'

const GameParticipant = () => {
  
  const [games, setGames] = useState([])

  useEffect(()=>{
    const getGames = async ()=>{
    const res = await  getGame()
    setGames(res.games)
    }
    getGames()
  },[])


  return (
    <section className="min-h-screen w-full p-5">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {
            games.map((match)=>(
              <TournamentsCard
        key={match._id}  
        title={match.title}
        game={match.gameName}
        mode={match.mode}
        entry={match.entry}
        prize={match.prize}
        img={match.img}
        time={match.time}
        btnText={'Check Participants'}
        id={match._id}
        route={`/match-participants/${match._id}`}

        />
            ))
          }
          
        </div>
    </section>
  )
}
export default GameParticipant