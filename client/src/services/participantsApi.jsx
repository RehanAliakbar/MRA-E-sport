import {participantAPI} from "./api"

export const getGameParticipant = async (id)=>{
    const res = await participantAPI.get(`/admin/game-participant/${id}`)
    return res
}

export const searchParticipant = async (data)=>{
   const res = await participantAPI.post('/find-participant',
    data
   )
   return res
}