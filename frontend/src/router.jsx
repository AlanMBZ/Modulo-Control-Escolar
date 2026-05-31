import { createBrowserRouter } from "react-router-dom";

import Layout from "./components/Layout";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CapturaCalificacion from "./pages/CapturaCalificacion";
import Historial from "./pages/Historial";

export const router = createBrowserRouter([

    {
        element: <Layout />,

        children: [

            {
                path: "/",
                element: <Dashboard />
            },

            {
                path: "/captura",
                element: <CapturaCalificacion />
            },

            {
                path: "/historial",
                element: <Historial />
            }

        ]

    },

    {
        path: "/login",
        element: <Login />
    }

]);