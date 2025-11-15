import { useState } from 'react'
import Home from './Pages/Home'
import Favorite from './Pages/Favorite'
import {Routes, Route} from "react-router-dom"
import NavBar from './Components/NavBar'
import { MovieProvider } from './context/MovieContext'
import './css/App.css'


function App() { 
  return (

  <MovieProvider>
    
    <NavBar/>   
      <main className='main-content'>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/Favorites' element={<Favorite/>} />

    </Routes >
   </main>
</MovieProvider>
  
  )
}

export default App
