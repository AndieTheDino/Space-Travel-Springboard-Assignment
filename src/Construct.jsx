import {React, useState} from 'react'
import { useOutletContext } from 'react-router-dom';
import Ship from './Ship';
import { useShips } from './ShipContext';

const Construct = () => {
  const {currentIndex, setCurrentIndex} = useShips();
  const {shipData, setShipData, INITIAL_STATE} = useOutletContext();
  const [formData, setFormData] = useState({
    Name: '',
    Capacity: ''
  });

  const addShip = (Name, Capacity) => {
    setShipData(shipData => [...shipData, {Name, Capacity: Number(Capacity)}])
  };

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleIncrement = () => {
    setCurrentIndex(currentIndex => currentIndex+1);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    addShip(formData.Name, formData.Capacity);
    setFormData({Name: '', Capacity: ''})
    handleIncrement();
    
  }


  console.log(currentIndex);
  console.log(shipData[currentIndex].Name);
  console.log(shipData);
  return (
   <form onSubmit={handleSubmit}>
      <label htmlFor="Name" id='label'>Name:</label>
      <input
        id='Name'
        type='text'
        name='Name'
        placeholder="Ship's Name"
        value={formData.Name}
        onChange={handleChange}
        required
      />
      <label htmlFor="Capacity" id='label'>Capacity:</label>
      <input 
        id='Capacity'
        type='number'
        name='Capacity'
        placeholder="Ship's Total Capacity"
        value={formData.Capacity}
        onChange={handleChange}
        required
      />
      <button id='createShip'>Create Ship</button>
   </form>
  )
}

export default Construct
