import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <nav>
            <div className="Homecontainer">
                <h3>Bienvenido</h3> 
                
                <Link to="/Dia">
                    <button className="buttonHome">Dia</button>
                </Link>

                <Link to="/Semana">
                    <button className="buttonHome">Semana</button>
                </Link>

                <Link to="/Mes">
                    <button className="buttonHome">Mes</button>
                </Link>
            </div>
        </nav>
    );
}