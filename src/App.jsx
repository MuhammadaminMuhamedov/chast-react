import React from 'react'
import "./App.css"
import Nav from './Nav/Nav'
import Meals from './Meals/Meals'
import Desserts from './Desserts/Desserts'

const App = () => {
  return (
    <div>
      <Nav/>
         <h1 className='h1'>Welcome Basilic Restaurant</h1>
         <Meals/>
         <Desserts/>
    </div>
  )
}

export default App

