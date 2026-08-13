import { FiSearch } from "react-icons/fi";

import "./Topbar.css";

function Topbar(){
   return(
    <div className="topbar">
        <div className="topbar-heading-section">
           <h1>DashBoard</h1>
           <p>Wellcome Admin</p>
        </div>
        <div className="topbar-search-section">
           <FiSearch className="topbar-search-icon"/>
           <input type="search" placeholder="Search Here.." className="topbar-search"/>
         </div>
        <div className="topbar-icons">
           <img src="" alt="Full Screen icon" className="topbar-fullscreen-icon"/>
           <img src="" alt="Notification icon" className="topbar-notification-icon"/>
           <img src="" alt="Mail icon" className="topbar-mail-icon"/>
        </div>
        <div className="current-date-section">
           <p>13 Aug 2026</p>
        </div>
        <div className="profile-section">
            <p>Hello User1</p>
        </div>
    </div>
   ) 
}
export default Topbar;