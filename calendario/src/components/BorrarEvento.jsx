import {useState} from 'react';


function DeleteEvent(){
    const[id, setId] = useState('');

    const handleClick = async () => {
        await fetch (`http://localhost:3000/events/${id}`,
            {method: 'DELETE'}
        );
    };



    return(
        <div>
            <input type="text" placeholder="Ingresa el id: " value={id} 
            onChange={(e) => setId(e.target.value)}/>
            <button onClick={handleClick}>borrar</button>
        </div>
        
    )
}

export default DeleteEvent;