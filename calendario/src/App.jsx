import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Pages/Home.jsx';
import Dia from './Pages/Dia.jsx';
import Mes from './Pages/Mes.jsx';
import Semana from './Pages/Semana.jsx';
import DeleteEvent from './components/BorrarEvento.jsx'
import EditarEvento from './components/EditarEvento.jsx'
import { useEditarEvento } from './hooks/onEdit';

function App() {
  const [count, setCount] = useState(0)

  // --- Editar evento ---
  const { events, onEdit } = useEditarEvento();
  const [eventoEditar, setEventoEditar] = useState(null);
  const [idEditar, setIdEditar] = useState('');

  const handleEditAccept = async (eventoActualizado) => {
    await onEdit(eventoActualizado);
    setEventoEditar(null);
  };

  const handleEditCancel = () => {
    setEventoEditar(null);
  };

  const handleEditClick = () => {
    const evento = events.find(e => e.id === Number(idEditar));
    if (evento) setEventoEditar(evento);
  };
  // --- Fin editar evento ---

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/Dia" element={<Dia/>}/>
          <Route path="/Mes" element={<Mes/>}/>
          <Route path="/Semana" element={<Semana/>}/>
        </Routes>

        <div className="evento-acciones">
          <DeleteEvent id={idEditar} setId={setIdEditar} />
          <button onClick={handleEditClick}>editar</button>
        </div>

        {eventoEditar && (
          <EditarEvento
            evento={eventoEditar}
            onAccept={handleEditAccept}
            onCancel={handleEditCancel}
          />
        )}
      </BrowserRouter>
    </>
  )
}

export default App