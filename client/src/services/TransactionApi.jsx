import {API} from "./api"

export const getTransactionHistory = async ()=>{
   const res = await API.get('/user/transaction/history')
   return res
}