import axios from "axios"

export const API  =axios.create({
    baseURL:"http://localhost:3000/api",
    withCredentials:true
})

const protectedAPI = axios.create({
    baseURL:"",
    withCredentials:true
})

export const participantAPI  =axios.create({
    baseURL:"http://localhost:3000/api/games",
    withCredentials:true
})