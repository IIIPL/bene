import React from 'react'

const Card2 = (props) => {
  return (
    <div>
         <div className="item-card"  onClick={props.onClick}>
      <img src={props.img} alt={props.para} />
      <div className='bottom-text'>
        <p>{props.para}</p>
      </div>
    </div>
    </div>
  )
}

export default Card2