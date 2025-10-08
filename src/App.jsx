/** @format */

import { Link, Route, Routes } from "react-router";
import Home from "./pages/Home";
import Agences from "./pages/Agences";
import Projects from "./pages/Projects";
import NavBar from "./components/Navigation/NavBar";
import FullScreenNav from "./components/Navigation/FullScreenNav";

const App = () => {
  
  return (
    <div>
      <NavBar/>
      <FullScreenNav/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agences" element={<Agences />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </div>
  );
};

export default App;
