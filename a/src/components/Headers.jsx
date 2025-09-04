import React from 'react'
import {  NavLink } from 'react-router-dom'

export default function Headers() {
  return (
    <div> 
        <NavLink to={'/'}>Home</NavLink>
          <NavLink to={'/Settings'}>Settings</NavLink>
           <NavLink to={'/User'}>User</NavLink>
           <NavLink to={'/Usage'}>Usage</NavLink>
     
    </div>
  )
}
