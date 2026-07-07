import { useContext } from "react"
import { AuthContext } from "../contexts/AuthContext"
import { Navigate, useNavigate } from "react-router-dom"

const EmployeeRouter = ({children}) => {

    
    const {user, loading} = useContext(AuthContext)

    if(!user){
        return <Navigate to={'/'}/>
    }

    if(user.role !== 'admin' && user.role !== "employee"){
        return <Navigate to={'/'}/>
    }


  return children
}
export default EmployeeRouter