import {RiPlayFill} from "react-icons/ri"

export const Button = ({text, click, style, id, disabled, icon, link }) => {
  return (
    <button className={` bg-secondary/30  border border-secondary    px-5 py-2 rounded hover:bg-secondary/50 flex justify-center font-semibold  items-center gap-2 text-center transition-all cursor-pointer transform hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20   ${style} `}
    onClick={click}
    disabled={disabled}
    >
        {text} {icon}
    </button>
  )
}


export const JoinNowBtn = ({text, click})=>{
  return (
    <>
  <button
  onClick={click}
  className="bg-accent/45 flex items-center justify-center w-full text-2xl border-none cursor-pointer ${style} px-4 py-2 rounded-lg hover:bg-accent/80 transition-all">
    {text}
  </button>
  </>
  )
}

export const LogoutBtn = ({text, click, style })=>{
  return(
    <>
    <button
    onClick={click}
    className={`p-2 rounded-full bg-secondary/30 border border-secondary cursor-pointer hover:bg-secondary/10 transition-colors ${style}`}>
      {text}
    </button>
    </>
  )
}