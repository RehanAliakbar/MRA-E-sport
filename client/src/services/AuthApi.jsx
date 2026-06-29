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