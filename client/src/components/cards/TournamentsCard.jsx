import { Button, JoinNowBtn } from "../ui/Button";
import { getSingleGame } from "../../services/GameApi";
import { API } from "../../services/api";
import { Link, useNavigate } from "react-router-dom";

const TournamentsCard = ({
  id,
  title,
  game,
  prize,
  img,
  time,
  desc,
  entry,
  mode,
  click,
  btnText,
  route
}) => {

  const navigate = useNavigate()

  const handleClick = async (id) => {
    console.log(id);
    const res = await getSingleGame(id);
    console.log(res.game);
    navigate('/match-detail')


  };
  const tagItem = [entry, prize, mode];
  return (
    <div className="w-full  relative bg-card rounded-2xl border border-cyan-400/20 hover:border-cyan-400/70 shadow-lg hover:shadow[0_0_40px_rgba(0,255,255,.3)] transition-all duration-500 overflow-hidden cursor-default  ">
      <div className="relative h-52 overflow-hidden ">
        <div className="absolute inset-0 z-10 pointer-events-none">
          <div className="absolute left-0 ring-0 h-1  bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_cyan] animate-scan"></div>
          <div
            className="absolute inset-0 opacity-20 "
            style={{
              background:
                "repeatingLinearGradient(0deg, rgba(0,255,255,.1)) 0px, rgba(0,255,255,.1) 2px, transparent 2px, transparent 4px",
            }}
          ></div>
        </div>
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-100 brightness-75"
        />
        <span className="absolute top-4 left-4 z-20 text-xs py-1 px-3 font-bold rounded-full bg-primary border border-fuchsia-500/50 backdrop-blur-md text-fuchsia-300 group-hover:bg-fuchsia-500/30 group-hover:border-fuchsia-400 shadow-[0_0_8px_rgba(217,70,239,.3)] transition-all duration-400">
          At {time}
        </span>
        <span className="absolute top-4 right-4 z-20 text-xs font-bold px-3 py-1 rounded-full bg-cyan-400 text-black shadow-[0_0_12px_rgba(0,240,255,0.6)] group-hover:shadow-[0_0_20px_cyan] group-hover:bg-cyan-300 transition-all duration-400">
          {game}
        </span>
      </div>

      <div className="p-6 flex flex-col gap-4">
        <h2 className="text-2xl font-bold tracking-widest text-cyan-300 [text-shadow:0_0_10px_rgba(0,240,255,0.7),0_0_20px_rgba(0,240,255,0.4)] group-hover:[text-shadow:0_0_15px_rgba(0,240,255,0.9),0_0_30px_rgba(0,240,255,0.5),0_0_40px_rgba(217,70,239,0.3)] transition-all duration-300">
          {title}
        </h2>
        <p className="text-sm text-gray-400 tracking-wide leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
          {desc}
        </p>
      </div>

      <div className="w-full p-3 mb-5">
        <Link to={route}>
        <JoinNowBtn
          
          text={btnText}
        />
        </Link>
      </div>
    </div>
  );
};
export default TournamentsCard;
