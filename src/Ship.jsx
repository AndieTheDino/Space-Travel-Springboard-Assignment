import React from 'react'
import './ship.css'
import Planets from './Planets'

const Ship = ({Name, Capacity}) => {
  return (
    <div className='ship'>
        <div className='emoji'>🚀</div>
        Name: {Name} <br />
        Capacity: {Capacity}<br />
    </div>
  )
}

export default Ship

