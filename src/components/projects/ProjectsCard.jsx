/** @format */

import React from "react";
import ten from "../../assets/ten.jpg";

const ProjectsCard = ({ elem }) => {
  console.log(elem);

  return (
    <>
      <div className="w-1/2 relative hover:rounded-2xl transition-all duration-500 ease-in-out overflow-hidden h-full bg-green-50 group">
        <img src={elem.image1} className="h-full w-full object-cover" alt="" />

        <div className="flex justify-center items-center absolute top-0 left-0 h-full w-full bg-black/30 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out">
          <h1 className="text-[3.5vw] text-white border-2 border-white font-[font1] uppercase px-8 pt-1.5 rounded-full transition-transform duration-500 ease-in-out transform group-hover:scale-110">
            VOIR LE PROJET
          </h1>
        </div>
      </div>
      <div className="w-1/2 relative hover:rounded-2xl transition-all duration-500 ease-in-out overflow-hidden h-full bg-green-50 group">
        <img src={elem.image2} className="h-full w-full object-cover" alt="" />

        <div className="flex justify-center items-center absolute top-0 left-0 h-full w-full bg-black/30 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out">
          <h1 className="text-[3.5vw] text-white border-2 border-white font-[font1] uppercase px-8 pt-1.5 rounded-full transition-transform duration-500 ease-in-out transform group-hover:scale-110">
            VOIR LE PROJET
          </h1>
        </div>
      </div>
      {/* <div className="h-150 w-full"></div> */}

    </>
  );
};

export default ProjectsCard;
