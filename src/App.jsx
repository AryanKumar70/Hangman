import { Route, Routes } from 'react-router-dom'
import './App.css'
import StartGame from './pages/StartGame'
import PlayGame from './pages/PlayGame'
import Home from './pages/Home'
import { useState } from 'react'
import { Wordcontext } from './context/WordContext'

function App() {

  const [wordList , setWordList] = useState([]);
 
  return (
    <Wordcontext.Provider value={{wordList , setWordList  }}>
        <Routes> 
          <Route path='/start' element={<StartGame />} />
          <Route path='/play' element={<PlayGame />} />
          <Route path='/' element={<Home/>} />
        </Routes>

    </Wordcontext.Provider>    
  )
}

export default App
