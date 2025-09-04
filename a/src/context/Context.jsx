import React, { useContext } from 'react'
import { Contex } from './Create'

export default function Contxt() {
  const{s,sets}=useContext(Contex)
   function handle(){
        sets(s+1)
    }

  return (
    <div>{s}
    <div>
          <button onClick={handle}></button></div></div>
  )
}
