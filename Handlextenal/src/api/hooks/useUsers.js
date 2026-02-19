import { useEffect, useState } from "react"
import { getUsers } from './users';

const useUsers = () => {
  //we have to hanle three states here
//data
//loading
//error

const [data, setData] = useState([])
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)


useEffect(()=>{
(async()=>{
 try {
   setLoading(true)
   setError("")
   const users = await getUsers();
   setData(users)
   
 } catch (error) {
  setError(error.message || "Request Failed")
 }finally{
  setLoading(false)
 }
})()
}, [])


  return {loading, error, data};

}

export default useUsers;