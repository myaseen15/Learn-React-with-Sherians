import React from 'react'

const Card = ({cardImg,cardText}) => {
  return (
    <>
      <div>
        <img src={cardImg} alt="" />
        <p>{cardText}</p>
      </div>
      
    </>
  )
}

export default Card
