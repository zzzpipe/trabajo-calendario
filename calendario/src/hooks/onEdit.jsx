import { useState, useEffect } from "react";

export function useEditarEvento() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/events")
      .then(res => res.json())
      .then(setEvents)
      .catch(console.error);
  }, []);

  const onEdit = async (eventoActualizado) => {
    await fetch(`http://localhost:3000/events/${eventoActualizado.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(eventoActualizado)
    });
    setEvents(prev => prev.map(e => e.id === eventoActualizado.id ? eventoActualizado : e));
  };

  return { events, onEdit };
}