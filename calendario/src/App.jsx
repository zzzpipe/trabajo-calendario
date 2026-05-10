import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Routes, Route,Link } from 'react-router-dom';
import Home from './Pages/Home.jsx';
import Dia from './Pages/Dia.jsx';
import Mes from './Pages/Mes.jsx';
import Semana from './Pages/Semana.jsx';
import DeleteEvent from  './components/BorrarEvento.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (

    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/Dia" element={<Dia/>}/>
          <Route path="/Mes" element={<Mes/>}/>
          <Route path="/Semana" element={<Semana/>}/>
        </Routes>
        <DeleteEvent/>
      </BrowserRouter>
    </>



  )
}

export default App
