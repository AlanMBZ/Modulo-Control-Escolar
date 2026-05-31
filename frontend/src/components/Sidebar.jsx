import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import "../styles/sidebar.css";

export default function Sidebar() {

    const navigate =
        useNavigate();

    function cerrarSesion() {

        localStorage.removeItem(
            "token"
        );

        localStorage.removeItem(
            "usuario"
        );

        navigate("/login");

    }

    return (

        <div className="sidebar">

            <h2>
                Control Escolar
            </h2>

            <hr />

            <nav>

                <ul>

                    <li>
                        <Link to="/">
                            Dashboard
                        </Link>
                    </li>

                    <li>
                        <Link to="/captura">
                            Captura
                        </Link>
                    </li>

                    <li>
                        <Link to="/historial">
                            Historial
                        </Link>
                    </li>

                </ul>

            </nav>

            <hr />

            <button
                className="sidebar-logout"
                onClick={cerrarSesion}
            >
                Cerrar Sesión
            </button>

        </div>

    );

}