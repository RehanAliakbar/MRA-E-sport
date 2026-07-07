import { useEffect, useState, createContext } from "react"
import {API} from "../services/api"
import { Navigate, useNavigate } from "react-router-dom"


export const AuthContext = createContext()

const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(false)

    const logout = async ()=>{
        try{
            await API.get("/auth/logout")
            setUser(null)


        }catch(err){
            console.log(err)
        }
    }

    const checkAuth = async ()=>{
        try{
            const response = await API.get('/auth/get-me')
            setUser(response.data.user)
        }catch(err){
            console.log(err)
            setUser(null)
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
            checkAuth()
    },[])
  return (
    <AuthContext.Provider 
    value={{user, setUser,loading, setLoading, logout}}
    >
        {children}
    </AuthContext.Provider>
  )
}
export default AuthProvider