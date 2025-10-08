/** @format */

import React, { useContext, useRef } from "react";
import k72 from "../../assets/K72.png";
import menu from "../../assets/menu.png";
import { NavBarContext } from "../../context/NavContext";
const NavBar = () => {
  const hoverRef = useRef(null);
  const { navOpen, setNavOpen } = useContext(NavBarContext);

  return (
    <div className="flex w-full fixed top-0 z-3 justify-between  ">
      <div className="h-[6vw] max-sm:h-[20vw] max-sm:w-[40vw] w-[12vw] flex items-start ">
        <img src={k72} alt="" className="h-full invert w-full object-cover" />
      </div>

      <div
        className="h-[3.4vw] max-sm:h-[11vw] max-sm:w-[42vw] w-[16vw] relative overflow-hidden"
        onMouseEnter={() => {
          hoverRef.current.style.height = "100%";
        }}
        onMouseLeave={() => {
          hoverRef.current.style.height = "0%";
        }}
        onClick={() => setNavOpen((prev) => !prev)}
      >
        <div
          ref={hoverRef}
          className="  w-full flex items-center absolute top-0 left-0 bg-[#d3fd50] transition-[height] duration-300 ease-in-out z-10"
        >
          <img
            src={menu}
            alt="menu"
            className="w-full h-full mt-8 ml-10 object-cover invert transition-all duration-300"
          />
        </div>

        <div className="h-full   w-full flex items-center bg-black transition-all duration-300">
          <img
            src={menu}
            alt="menu"
            className="w-full h-full mt-8 max-sm:mt-2 ml-10 object-cover invert-0 transition-all duration-300"
          />
        </div>
      </div>
    </div>
  );
};

export default NavBar;
