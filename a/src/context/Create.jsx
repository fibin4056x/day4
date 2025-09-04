import React, { createContext, useState } from 'react'
import Contxt from './Context'

    const Contex=createContext() 
export default function Create() {

    const[s,sets]=useState(0)
    
   
    return (

    <div>
        <div>
        <Contex.Provider value={{s,sets}}>
            <Contxt/>
        
        </Contex.Provider>
        </div>
        </div>
  )
}
export{Contex}