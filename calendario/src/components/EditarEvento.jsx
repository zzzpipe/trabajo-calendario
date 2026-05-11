import { useState, useEffect } from "react";

function EditarEvento({ evento, onAccept, onCancel }) {
  const [formData, setFormData] = useState({
    titulo: "",
    horaInicio: "",
    horaFin: ""
  });

  useEffect(() => {
    if (evento) {
      setFormData({
        titulo: evento.titulo,
        horaInicio: evento.horaInicio,
        horaFin: evento.horaFin
      });
    }
  }, [evento]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const eventoActualizado = {
      ...evento,
      titulo: formData.titulo,
      horaInicio: formData.horaInicio,
      horaFin: formData.horaFin
    };
    onAccept(eventoActualizado);
  };

  return (
    <form className="crear-evento-form" onSubmit={handleSubmit}>
      <h3>Editar evento</h3>
      <p className="dia-seleccionado">
        Día: <strong>{evento?.dia}</strong>
      </p>
      <div className="form-group">
        <label>Título</label>
        <input
          type="text"
          name="titulo"
          value={formData.titulo}
          onChange={handleChange}
          placeholder="Ej: Reunión"
          required
        />
      </div>
      <div className="form-group">
        <label>Hora de inicio</label>
        <input
          type="time"
          name="horaInicio"
          value={formData.horaInicio}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label>Hora de fin</label>
        <input
          type="time"
          name="horaFin"
          value={formData.horaFin}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-actions">
        <button type="button" className="btn-cancelar" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="btn-aceptar">
          Guardar
        </button>
      </div>
    </form>
  );
}

export default EditarEvento;