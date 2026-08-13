import { Routes,Route } from "react-router-dom";
import DashboardLayout from "./layout/DashboardLayout.jsx";
import DashBoard from "./views/Dashboard/Dashboard.jsx";

import './App.css'

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<DashboardLayout/>}>
         <Route index element={<DashBoard/>}/>
      </Route>
    </Routes>
    </>
  )
}

export default App
