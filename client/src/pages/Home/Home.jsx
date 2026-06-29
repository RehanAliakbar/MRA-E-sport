import Footer from "../../components/footer/Footer"
import HomePageMain from "./HomePageMain"
import HomePageWinner from "./HomePageWinner"
import HomeTournaments from "./HomeTournaments"
import HomePageMatches from "./HomePageMatches"

const Home = () => {
  return (
    <>
    <div className="home-bg"></div>
    <div className="home-bg-overlay"></div>
   <div className="bg-bg/50 h-full w-full">
     <HomePageMain/>
    <HomeTournaments/>
    <HomePageMatches/>
    <HomePageWinner/>
    <Footer/>
   </div>
    </>
  )
}
export default Home