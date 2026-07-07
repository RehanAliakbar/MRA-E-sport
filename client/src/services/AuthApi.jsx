import { API } from "./api";

export const signupUser = async (formData)=>{
   const res = await API.post('/auth/register',
        formData
    )
    return res
}

export const login = async (formData)=>{
    const res = await API.post('/auth/login', formData)
    return res
}

export const updateUser = async (data)=>{
    const res = await API.patch("auth/update-me/",
        data
    )
    return res

}

export const getAllUsers = async()=>{
    try{
        const res = await API.get('auth/get-all-users')
        return res
    }catch(err){
        console.log(err)
    }
}

export const handleUserState = async (id)=>{
    try{
        const res = await API.post(`/auth/block-user/${id}`)
        return res
    }catch(err){
        console.log(err.message)
    }
}