import { useEventos } from '../hooks/onDelete';

function DeleteEvent({ id, setId }) {
  const { onDelete } = useEventos();

  const handleClick = () => {
    onDelete(id);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Ingresa el id: "
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <button onClick={handleClick}>borrar</button>
    </div>
  )
}

export default DeleteEvent;