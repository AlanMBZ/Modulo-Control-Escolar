import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    login
} from "../services/authService";

import "../styles/login.css";

import logoTesco
    from "../assets/logo-tesco.png";

export default function Login() {

    const navigate =
        useNavigate();

    const [correo, setCorreo] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [error, setError] =
        useState("");

    async function iniciarSesion(e) {

        e.preventDefault();

        try {

            const resultado =
                await login(
                    correo,
                    password
                );

            localStorage.setItem(
                "token",
                resultado.token
            );

            localStorage.setItem(
                "usuario",
                JSON.stringify(
                    resultado.usuario
                )
            );

            navigate("/");

            if (
                resultado.usuario.rol ===
                "ALUMNO"
            ) {

                navigate(
                    "/historial"
                );

            } else {

                navigate(
                    "/"
                );

            }

        } catch {

            setError(
                "Credenciales incorrectas"
            );

        }

    }

    return (

        <div className="login-container">

            <div className="login-card">

                <img
                    src={logoTesco}
                    alt="TESCo"
                    className="login-logo"
                />

                <h1>
                    Control Escolar
                </h1>

                <p>
                    Iniciar Sesión
                </p>

                <form
                    onSubmit={iniciarSesion}
                >

                    <input
                        type="email"
                        placeholder="Correo"
                        value={correo}
                        onChange={(e) =>
                            setCorreo(
                                e.target.value
                            )
                        }
                    />

                    <input
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) =>
                            setPassword(
                                e.target.value
                            )
                        }
                    />

                    <button type="submit">
                        Iniciar Sesión
                    </button>

                    {
                        error && (
                            <p className="login-error">
                                {error}
                            </p>
                        )
                    }

                </form>

            </div>

        </div>

    );

}