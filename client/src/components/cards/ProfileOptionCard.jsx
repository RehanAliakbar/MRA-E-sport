import { NavLink } from "react-router-dom"
import { Button } from "../ui/Button"

const ProfileOptionCard = ({icon, text, btnText, pageLink}) => {
  return (
    <>
     <div className=" profileOptionCard">
            <div className="text-6xl text-center flex items-center w-full justify-center mt-5 text-primary/50">
              {icon}
            </div>
            <div className="p-3">
              <p className="mb-3 sm:text-2xl lg:text-sm"> {text} </p>
             <div className="w-full flex justify-center">
              <NavLink to={pageLink}>
                 <Button text={btnText} style={'bg-primary'}/>
             </NavLink>
             </div>
            </div>
          </div>
    </>
  )
}
export default ProfileOptionCard