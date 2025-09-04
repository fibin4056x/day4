import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams,useNavigate } from 'react-router-dom'
export default function Details() {
const {userid}=useParams()
const [user,setuser]=useState([])
useEffect(()=>{
 axios.get('http://localhost:3000/users').then((res)=>{

    
    const rs=res.data.find((user)=>user.id===userid)
    
 
    setuser(rs)
 });
},[userid])
const navigate=useNavigate()
  return (
    <div>
      {user.name}
       <button onClick={()=>{
            navigate("/User")
          }}>back</button>
    </div>
  )
}

