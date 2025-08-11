import {React, useState} from 'react'
import { useOutletContext } from 'react-router-dom';
import Ship from './Ship';

const Construct = () => {
  const {shipData, setShipData} = useOutletContext();

  const addShip = (Name, Capacity) => {
    setShipData(shipData => [...shipData, {Name, Capacity}])
  }

  const handleChange = (e) => {
    const {name, value} = e.target;
    setShipData(shipData => ({
      ...shipData,
      [name]: value
    }))
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    addShip(shipData.Name, shipData.Capacity);
    setShipData(INITIAL_STATE);
    console.log(shipData);
  }

  return (
   <form onSubmit={handleSubmit}>
      <label htmlFor="Name">Name:</label>
      <input
        id='Name'
        type='text'
        name='Name'
        placeholder="Ship's Name"
        value={shipData.Name}
        onChange={handleChange}
      />
      <label htmlFor="Capacity">Capacity:</label>
      <input 
        id='Capacity'
        type='text'
        name='Capacity'
        placeholder="Ship's Total Capacity"
        value={shipData.Capacity}
        onChange={handleChange}
      />
      <button>Create Ship</button>
   </form>
  )
}

export default Construct
