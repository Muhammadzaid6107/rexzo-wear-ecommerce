import React from 'react'
import name from "../assets/name.jpg"
import tshirt from "../assets/Tshirt.webp"

const Heromain = () => {
  return (
    <div>
      <div className="heromain">
        <div className="imghero1">
            <img src={name} alt="" className='imgname1'/>
        </div>
        <div className="imghero2">
            <img src={tshirt} alt="" className='imgname2'/>
        </div>
        
      </div>
    </div>
  )
}

export default Heromain
