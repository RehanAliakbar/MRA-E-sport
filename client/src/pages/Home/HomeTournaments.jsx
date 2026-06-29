import { useEffect } from "react"
import { getNextGame } from "../../services/GameApi"
import { useContext } from "react"
import { AuthContext } from "../../contexts/AuthContext"
import { useState } from "react"
import { Button } from "../../components/ui/Button"
import { Link } from "react-router-dom"

const HomeTournaments = () => {

  const [nextGame, setNextGame] = useState(null)
  const {user} = useContext(AuthContext)
  console.log(user)
  const message = nextGame?.nextGame ? "You will get your room ID and password before 15 min of match" : "Hey player, Welcome to MRA e-sport. India's best platform to make your career in gaming."


  useEffect(()=>{
    if(user){
      const getUserNextGame = async ()=>{
      const res = await getNextGame(user.id)
      setNextGame(res.data.nextGame)
      console.log("Hello")
    }
      
    getUserNextGame()
    }

  },[user])
  console.log(nextGame)

 
  
  return (
    <section className="mt-5 grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 h-full">
      <div className='homeTournamentCard'>
        <div className="h-52 w-full relative rounded-lg flex justify-center">
      <img src={nextGame ? nextGame?.game.img : './Gaming.svg'} alt="" 
      className={` object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-100 brightness-75 h-full ${nextGame ? "w-full": ''}`}
      />

        </div>
        <div className="p-3 flex space-y-3 mt-3 flex-col ">
          <h3 className="text-3xl font-semibold text-secondary">{nextGame?.game.title}</h3>
          <p className=" text-lg">{nextGame?.game.desc}</p>
          <p className="text-2xl sm:text-xl font-semibold text-text/60">{message}</p>
          <div className="w-full flex justify-center mt-3">
            <Link to={!user ? "/login" : !nextGame ? '/tournaments' : '/room-detail'}>
            <Button
            style={!nextGame ? 'text-2xl' : ""}
            text={!user ? "Join us now" : nextGame ? 'Get Match Details' : "Join a Match"}/>
            </Link>
          </div>
        </div>
      </div>
      <div className=" homeTournamentCard">
        
      </div>
      <div className=" homeTournamentCard">
        
      </div>
      
    </section>
  )
}
export default HomeTournaments