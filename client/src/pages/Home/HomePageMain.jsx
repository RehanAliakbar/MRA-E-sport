import {Canvas} from "@react-three/fiber"
import HomeController from "./HomeController"
import { OrbitControls } from "@react-three/drei"

const HomePageMain = () => {
  return (
    <section className="">
      <div className="h-full w-full flex items-center justify-center  relative ">
        <div className="absolute top-[30%] left-[50%] translate-[-50%] h-40 w-40 rounded-full bg-primary/50 blur-3xl ">
          
        </div>
        <div className="absolute top-0 left-0 right-0 \ h-full w-full z-0">
          
          <Canvas>
            <ambientLight intensity={1}/>
            {/* <axesHelper args={[5]}/> */}
            <spotLight intensity={10} position={[3,3,3]} color={0xffffff}/>
            <OrbitControls enableZoom={false}/>
            <directionalLight intensity={3} color={0xffffff} position={[3,3,3]}/>
            {/* <directionalLight intensity={1} color={0x6C5CE7} position={[0,0,3]}/> */}
        <HomeController/>
        </Canvas>
        </div>
        <div className="h-full w-full pointer-events-none flex justify-center relative">
            {/* <div className="absolute hidden md:block left-10 top-10">
                
               

                <div className="h-10 w-60 border border-primary/30 rounded shadow-2xl bg-primary/5 flex ">
              <h3>Live now <span className="h-3 w-3 rounded-full bg-accent ">
                <span className="h-2 w-2 bg-accent p-1 rounded-full"></span></span></h3>
                </div>
                
            </div> */}
            <div className="absolute hidden md:block right-10 top-10">
                
                {/* Countdown Components */}

                {/* <div className="h-45 w-60  p-3 rounded   flex justify-between flex-col">
              <div className="text-center h-30 overflow-auto ">
                <p className="text-xl font-semibold mt-2 w-full border-b border-primary/30 shadow p-2 rounded-lg flex justify-between px-5"> <span className="text-secondary">Pos</span> Md Rehan <span className="text-accent"> ₹100</span></p>
                
                <p className="text-xl font-semibold mt-2 w-full border-b border-primary/30 shadow p-2 rounded-lg flex justify-between px-5"> <span className="text-secondary">Pos</span> Md Rehan <span className="text-accent/80"> ₹100</span></p>
                <p className="text-xl font-semibold mt-2 w-full border-b border-primary/30 shadow p-2 rounded-lg flex justify-between px-5"> <span className="text-secondary">Pos</span> Md Rehan <span className="text-accent/80"> ₹100</span></p>

                
              </div>
              <h3 className="text-sm  text-neutral-400 uppercase text-center font-semibold">Top players of this week</h3>
                </div> */}
                
            </div>


         <div className="absolute  bottom-5 flex flex-col items-center text-center z-10 space-y-2 ">
           <h1 className="text-3xl  sm:text-5xl md:text-6xl lg:text-7xl font-black text-white/50">Welcome to <span className="text-secondary/60 gradient-text">MRA</span> Esport </h1>
          <p className="uppercase  "></p>
          <p className=" text-lg sm:text-lg text-neutral-400 md:text-m font-semibold relative pb-3 shadow-2xl after:rounded  sub-text">compete in epic tournaments, <br /> showcase your skill, and become the champion.</p>
          <div className="flex flex-col sm:flex-row gap-5 w-full mt-5 justify-center">
            <button className="primary-btn">Join a Match</button>
            <button className="secondary-btn">Weekly Leaderboard</button>
          </div>
         </div>
        </div>
      </div>
    </section>
  )
}
export default HomePageMain