import { data } from "react-router-dom";
import { API } from "./api";

export const createGame = async (gameData) => {
  const response = await API.post("/games/create-game", gameData);
  return response;
};

export const getGame = async ()=>{
     const res = await API.get("/games/get-games")
     return res.data
}


export const getSingleGame = async (id)=>{
  const res = await API.get(`games/get-single-game/${id}`)
  return res.data
}

export const joinTournament = async (inputData, id)=>{
  const res = await API.post(`games/join-game/${id}`,
    inputData
  )
  return res

}

export const checkJoin = async (id)=>{
  const res = await API.post(`games/check-join/${id}`)
  return res
}


export const getGameParticipant = async (id)=>{
    const res = await API.get(`games/admin/game-participant/${id}`)
    return res
}

export const getMyMatches = async ()=>{
  const res = await API.get('/games/find-my-games')
  return res
}

export const getNextGame = async ()=>{
  const res = await API.get("games/get-next-match",
    data
  )
  return res
}

