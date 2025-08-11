import React from 'react'
import './ship.css'

const Ship = ({Name, Capacity}) => {
  return (
    <div className='ship'>
        <div className='emoji'>🚀</div>
        Name: {Name} <br />
        Capacity: {Capacity}<br />
        button
    </div>
  )
}

export default Ship
