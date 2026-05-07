import { useState, useEffect } from "react";

export function useEventos() {
  const [events, setEvents] = useState([]);
  

  useEffect(() => {
    fetch("http://localhost:3000/events")
      .then(res => res.json())
      .then(setEvents)
      .catch(console.error);
  }, []);

  const onDelete = async (id) => {
    await fetch(`http://localhost:3000/events/${id}`, {
      method: "DELETE",
    });

    setEvents(prev => prev.filter(e => e.id !== id));
  };

  return { events, onDelete };
}