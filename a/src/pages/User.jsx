
import React, {  useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { Link, useSearchParams } from 'react-router-dom'
export default function User() {

  
  const [search,setserch]=useSearchParams()
 const cls= search.get('id');
  const use=useMemo(()=>{
   
  console.log(cls);
  
  },[cls])
  
  
 
    const [Data,setdata]=useState([])

    useEffect(()=>{
        axios.get('http://localhost:3000/users').then( res=> setdata(res.data))
    
    },[])

    function handle(e){
      setserch({
        
        id:e.target.value})
    }
  return (

     <div>
      <div>
        id<div>
          <select  onChange={handle}>
            <option value="1">1</option> 
              <option value="2">2</option>
                <option value="3">3</option>
                  
          </select>
        </div>
      </div>
      {Data.filter((item)=>{
        if(!cls){
          return true
        }
        return String(item.id)===cls
      })
      
      
      .map((item) => (
        <div key={item.id}>
         <Link to={`/details/${item.id}`}>{item.name}</Link>
         <div>
         
         </div>
        </div>
      ))}
    </div>
  )
}
