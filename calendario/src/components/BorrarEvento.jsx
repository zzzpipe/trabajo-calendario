import {useState} from 'react';
import { useEventos } from '../hooks/onDelete';


function DeleteEvent(){
    const[id, setId] = useState('');
    const {onDelete} = useEventos();

   
    const handleClick = ()=>{
        onDelete(id);
    };

    
    return(
        <div>
            <input 
                type="text" 
                placeholder="Ingresa el id: " 
                value={id} 
                onChange={(e) => setId(e.target.value)}
            />
            <button onClick={handleClick}>
                borrar
            </button>
        </div>
        
    )
}

export default DeleteEvent;