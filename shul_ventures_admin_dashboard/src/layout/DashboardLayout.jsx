import { Outlet } from "react-router-dom";
import Topbar from "../components/Topbar/Topbar.jsx";
import Sidebar from "../components/Sidebar/Sidebar.jsx";

import "./DashboardLayout.css";
function DashboardLayout(){
    return(
        <>  <div className="dashboard-layout">
             <Sidebar/>
               <div className="dashboard-content">
                 <Topbar/>
                 <main className="dashboard-main">
                    <Outlet/>
                 </main>
                </div>
             </div>
        </>
    )
}
export default DashboardLayout;