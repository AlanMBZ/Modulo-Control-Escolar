import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

import "../styles/layout.css";

export default function Layout() {

    return (

        <div className="layout">

            <Sidebar />

            <div className="layout-content">

                <Outlet />

            </div>

        </div>

    );

}