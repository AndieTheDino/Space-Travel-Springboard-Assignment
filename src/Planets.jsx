import React, {useState} from 'react'
import ShipIcon from './ShipIcon'
import { useShips } from './ShipContext'

const Planets = () => {
  const {shipData, currentIndex, } = useShips();
  const [selectedValue, setSelectedValue] = useState('')
  const [showChild, setShowChild] = useState(false);
  const [options, setOptions] = useState([]);
  const [text, setText] = useState("");

  const addToOptions = (e) => {
    let temp = [...options, text];
    setOptions(temp);
  }

  const toggleChild = () => {
    setShowChild(!showChild)
  }
  const handleChange = (e) => {
    setSelectedValue(e.target.value)
  }
  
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
        <option value={shipData[currentIndex].Name}>{shipData[currentIndex].Name}</option> 
        <option value="Frontier">Frontier</option> 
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
         <p id='planetFact'>Venus, the second planet from the sun, is known for its scorching temperatures, thick atmosphere, and unique rotation. <br />
            It's often called Earth's "sister" or "twin" due to their similar size and mass. However, it's much deadlier than earth, so steer clear when possible.</p>
      </div>

      <div className='planet'>
          <button className='sendBtn' onClick={toggleChild}>{showChild ? 'Leave Earth' : 'Send Ship to Earth'}</button>
        {showChild && <ShipIcon selectedValue={selectedValue}/>}
        Earth
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>Earth, our home planet, is a dynamic world with a fascinating array of characteristics. It's the third planet from the Sun, <br />
          and also the safest (unless you count the danger from humans, which then makes it the most dangerous planet.)
        </p>
      </div>

      <div className='planet'>
        <button className='sendBtn' onClick={toggleChild}>{showChild ? 'Leave Mars' : 'Send Ship to Mars'}</button>
        {showChild && <ShipIcon selectedValue={selectedValue}/>}
        Mars
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>Mars is the fourth planet from the Sun and is often called the "Red Planet" due to its reddish appearance caused by iron oxide (rust) in its soil, <br />
          so please do not eat it. We are not liable for any damage or radiation caused by ingesting Mars' soil.
        </p>
      </div>

      <div className='planet'>
        <button className='sendBtn' onClick={toggleChild}>{showChild ? 'Leave Jupiter' : 'Send Ship to Jupiter'}</button>
        {showChild && <ShipIcon selectedValue={selectedValue}/>}
        Jupiter
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>Jupiter, the fifth planet from the sun, is the largest in our solar system. It's a gas giant, primarily composed of hydrogen and helium, <br />
          and known for its Great Red Spot, a massive storm that has been raging for centuries. Venture at your own risk.</p>
      </div>

      <div className='planet'>
        <button className='sendBtn' onClick={toggleChild}>{showChild ? 'Leave Saturn' : 'Send Ship to Saturn'}</button>
        {showChild && <ShipIcon selectedValue={selectedValue}/>}
        Saturn
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>Saturn is the sixth planet from the Sun, known for its prominent ring system. <br />
         It is a gas giant composed primarily of hydrogen and helium, with a density lower than water, meaning it would float if placed in a giant tub. <br />
         Don't worry, it isn't currently possible to make a tub that big.
          </p>
      </div>

      <div className='planet'>
        <button className='sendBtn' onClick={toggleChild}>{showChild ? 'Leave Uranus' : 'Send Ship to Uranus'}</button>
        {showChild && <ShipIcon selectedValue={selectedValue}/>}
        Uranus
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>Uranus, the seventh planet from the Sun, is known for its icy composition. It's classified as an "ice giant", <br />
        and currently has no plans to stage an attack on earth.
        </p>
      </div>

      <div className='planet'>
        <button className='sendBtn' onClick={toggleChild}>{showChild ? 'Leave Neptune' : 'Send Ship to Neptune'}</button>
        {showChild && <ShipIcon selectedValue={selectedValue}/>}
        Neptune
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>Neptune, the eighth and farthest planet from the Sun, is a dark, cold, and windy ice giant. It's known for its deep blue color, <br />
          intense winds, and faint ring system. Bundle up if you're going here! We are not reliable for any frostbite, hypothermia, or death.
          </p>
      </div>

      <div className='planet'>
        <button className='sendBtn' onClick={toggleChild}>{showChild ? 'Leave Pluto' : 'Send Ship to Pluto'}</button>
        {showChild && <ShipIcon selectedValue={selectedValue}/>}
        Pluto
        <div className='planetEmoji'>🪐</div>
        <p id='planetFact'>Pluto, now classified as a dwarf planet, is a small, icy world located in the Kuiper Belt, beyond Neptune. <br />
          Discovered in 1930, it was long considered the ninth planet until its reclassification in 2006. We as an institution choose to ignore this reclassification, <br />
          and it is still a planet in our hearts.
          </p>
      </div>

    </div>
  )
}

export default Planets
