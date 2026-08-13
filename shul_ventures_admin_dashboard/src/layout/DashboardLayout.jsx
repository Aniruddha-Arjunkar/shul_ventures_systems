import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar.jsx";
import Sidebar from "../components/Sidebar/Sidebar.jsx";

function DashboardLayout(){
    return(
        <>
            <Navbar/>
            <Sidebar/>
            <main>
                <Outlet/>
            </main>
        </>
    )
}
export default DashboardLayout;