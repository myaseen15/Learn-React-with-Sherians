import React from 'react'
import Card from './components/Card';
import CardSection from './CardSection';
import Header from './components/Header'

const App = () => {
  const user = "Yaseen";
  const age = 19;
  return (
    <>
      {/* <h1>This is Muhammad {user}</h1>
      <h2>I am {age} year old</h2> */}
      <Header/>
      <CardSection/>
      
    </>
  )
}

export default App
