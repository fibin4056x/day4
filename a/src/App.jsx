import { Routes, Route, BrowserRouter } from "react-router-dom";

import Settings from "./pages/Settings";
import Usage from "./pages/Usage";
import Home from "./pages/Home";
import User from './pages/User'
import Headers from "./components/Headers";
import Details from "./pages/details";
import Create from "./context/Create";

export default function App() {
  return (
    <div>
    {/* <BrowserRouter>

      <Headers/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Settings" element={<Settings />} />
        <Route path="/Usage" element={<Usage />} />
        <Route path="/User" element={<User />} />
             <Route path="details/:userid" element={<Details />} />
        <Route path="*" element={<div>Page Not Found</div>} />
      </Routes>
      </BrowserRouter> */}
      <Create/>
    
    </div>
  );
}
