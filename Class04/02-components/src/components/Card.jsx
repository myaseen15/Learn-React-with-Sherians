import React from 'react'

const Card = () => {
  return (
    <>
    <div style={{border:"solid" ,display:'flex' ,padding:"20px 0", flexDirection:'column', alignItems:'center' , width:"320px", borderRadius:"15px" , gap:"10px"} }>
      <img src="https://kababjees.com/images/pic1.jpg" style={{width:"300px" , borderRadius:"15px"}} alt="" />
      <div style={{display:'flex', alignItems:"center", gap:"180px", marginTop:"20px"}}>
      <b>$300</b>
      <button style={{backgroundColor:'#f78706' ,color:"white", fontWeight:"bold", padding:"8px", borderRadius:"8px"}}>Order Now</button>

      </div>

    </div>
    </>
  )
}

export default Card
