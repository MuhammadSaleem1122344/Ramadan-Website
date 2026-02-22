import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Quran from  "./pages/Quran";
import Prayer from "./pages/Prayer"


import Zakat from "./pages/Zakat";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/quran" element ={<Quran/>}/>
       <Route path="/prayer" element ={<Prayer/>}/>
    

      <Route path="/zakat" element={<Zakat />} />
    </Routes>
  );
}

export default AppRoutes;