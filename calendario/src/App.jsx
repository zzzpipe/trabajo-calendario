import "./App.css";
import NuevoEvento from "./components/NuevoEvento";

function App() {
  const diaSeleccionado = "2026-05-06";

  const handleAccept = (evento) => {
    console.log("Evento creado:", evento);
  };

  const handleCancel = () => {
    console.log("Cancelado");
  };

  return (
    <div className="app-container">
      <NuevoEvento
        diaSeleccionado={diaSeleccionado}
        onAccept={handleAccept}
        onCancel={handleCancel}
      />
    </div>
  );
}

export default App;
