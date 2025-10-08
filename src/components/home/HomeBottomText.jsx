/** @format */

import React from "react";
import { Link } from "react-router";
const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex justify-center max-sm:gap-[6vw]   items-center mb-0 gap-5">
      <p>
        K72 est une agence qui pense chaque action pour nourrir la marque.
        Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée
        l’étincelle pour générer de l’émotion. Pour assurer une relation
        honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui
        doit être fait.
      </p>
      <div className=" hover:border-[#d3fd50] max-sm:px-2 max-sm:pt-1  hover:text-[#d3fd50] uppercase border-3  border-white rounded-full px-8 pt-2 pb-0 ">
        <Link
          to="/projects"
          className="text-[6vw] max-sm:text-[5vw]  leading-[5vw]  font-extrabold"
        >
          Projects
        </Link>
      </div>
      <div className="hover:border-[#d3fd50] max-sm:px-2 max-sm:pt-1 hover:text-[#d3fd50] border-3 uppercase border-white rounded-full px-8  pt-2 pb-0 ">
        <Link
          to="/agences"
          className="text-[6vw]  leading-[5vw] max-sm:text-[5vw] font-extrabold"
        >
          Agences
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
