import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { BrowserRouter, Routes, Route} from "react-router-dom";

import "../App.css";

import { ProtectedRoute } from "./ProtectedRoute"; 
import Navigator from "./Navigator";
import LogingButton from "./LoginButton";

import Home from "../pages/Home";
import Wave from "../pages/Wave";
import Waves from "../pages/Waves";

const Routing = () => {

  const { user } = useContext(UserContext); 

  return  (
    <BrowserRouter>

      <div className="div-nav">
        <Navigator />
        <LogingButton />
      </div>

      <Routes>
        <Route index element={<Home user={user}/>} />
        <Route path="/home" element={<Home user={user}/>} />

        <Route element={<ProtectedRoute isAllowed={!!user}/>}>
          <Route path="/wave" element={<Wave/>} />
          <Route path="/waves" element={<Waves/>} />
        </Route>
      </Routes>

    </BrowserRouter>
  )
}

export default Routing;
