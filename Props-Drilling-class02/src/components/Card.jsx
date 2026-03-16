import React from 'react'

function Card(props) {
  console.log(props);
  // console.log(props.user);
  
  return (

      <div className="card">
        <img src={props.img} alt="" />
        <h2>{props.user}, {props.age}</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
        </div>
      

  )
}

export default Card
