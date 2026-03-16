import React from 'react'
import Card from './components/Card'

const CardSection = () => {
  return (
    <div style={{display:'flex',flexWrap:"wrap", justifyContent:"space-around"}}>
      
        <Card/>
      
      <Card/>
      <Card/>
      
      <Card/>
    </div>
  )
}

export default CardSection
