import React, {useState} from 'react'
import ShipIcon from './ShipIcon'
import { useShips } from './ShipContext'

const Planets = () => {
  const {shipData} = useShips();
  const [selectedValue, setSelectedValue] = useState('')
  const [showChild, setShowChild] = useState(false);

  const toggleChild = () => {
    setShowChild(!showChild)
  }
  const handleChange = (e) => {
    setSelectedValue(e.target.value)
  }
  // console.log(shipData)
  return (
    <div>
      <h2 className='page'>Planets</h2>
      <h2 className='welcome'>These are all of the planets we have currently deemed safe for exploration. Keep an eye on the news, though, as planet safety is subject to change. <br />
        Click on a planet to send your ship there!
      </h2>

      <label htmlFor="ShipSelect"></label>
      <select  
        placeholder='Select Your Ship'
        id='ShipSelect'
        name="ShipSelect" 
        className='shipSelect'
        onChange={handleChange}
        value={selectedValue}
        >
        <option value="" disabled hidden>Choose Your Ship</option> 
        <option value="Frontier">Frontier</option> 
        <option value="New Ship">New Ship</option> 
        <option value="Another Ship">Another Ship</option> 
      </select>

      <div className='planet'>
       <button className='sendBtn' onClick={toggleChild}>{showChild ? 'Leave Mercury' : 'Send Ship to Mercury'}</button>
        {showChild && <ShipIcon selectedValue={selectedValue}/>}
        Mercury
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>The smallest planet in our solar system, Mercury is known for its extreme temperatures. <br />
         Because of this, heavy protective gear is required. We are not liable for any burns, deaths, or premature cremations.</p>
      </div>

      <div className='planet'>
         <button className='sendBtn' onClick={toggleChild}>{showChild ? 'Leave Venus' : 'Send Ship to Venus'}</button>
        {showChild && <ShipIcon selectedValue={selectedValue}/>}
        Venus
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>The smallest planet in our solar system, Mercury is known for its extreme temperatures. <br />
         Because of this, heavy protective gear is required. We are not liable for any burns, deaths, or premature cremations.</p>
      </div>

      <div className='planet'>
        Earth
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>The smallest planet in our solar system, Mercury is known for its extreme temperatures. <br />
         Because of this, heavy protective gear is required. We are not liable for any burns, deaths, or premature cremations.</p>
      </div>

      <div className='planet'>
        Mars
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>The smallest planet in our solar system, Mercury is known for its extreme temperatures. <br />
         Because of this, heavy protective gear is required. We are not liable for any burns, deaths, or premature cremations.</p>
      </div>

      <div className='planet'>
        Jupiter
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>The smallest planet in our solar system, Mercury is known for its extreme temperatures. <br />
         Because of this, heavy protective gear is required. We are not liable for any burns, deaths, or premature cremations.</p>
      </div>

      <div className='planet'>
        Saturn
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>The smallest planet in our solar system, Mercury is known for its extreme temperatures. <br />
         Because of this, heavy protective gear is required. We are not liable for any burns, deaths, or premature cremations.</p>
      </div>

      <div className='planet'>
        Uranus
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>The smallest planet in our solar system, Mercury is known for its extreme temperatures. <br />
         Because of this, heavy protective gear is required. We are not liable for any burns, deaths, or premature cremations.</p>
      </div>

      <div className='planet'>
        Neptune
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>The smallest planet in our solar system, Mercury is known for its extreme temperatures. <br />
         Because of this, heavy protective gear is required. We are not liable for any burns, deaths, or premature cremations.</p>
      </div>

      <div className='planet'>
        Pluto
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>The smallest planet in our solar system, Mercury is known for its extreme temperatures. <br />
         Because of this, heavy protective gear is required. We are not liable for any burns, deaths, or premature cremations.</p>
      </div>

    </div>
  )
}

export default Planets
