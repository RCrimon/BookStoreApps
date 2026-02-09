import React from 'react'
import Home from './home/Home'
import Course from './couser/Course'
import { Route,Routes } from 'react-router-dom'
import Singup from './components/singup'


const App = () => {
  return (
    <>
    <Routes>
      <Route path ='/' element = {<Home/>} />
      <Route path='/course' element = {<Course/>}/>
      <Route path='/singup' element = {<Singup/>}/>
    </Routes>
    </>
  )
}

export default App
