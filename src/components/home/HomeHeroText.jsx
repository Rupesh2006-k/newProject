/** @format */
import React from "react";
import video from "../../assets/video.mp4";
const HomeHeroText = () => {
  return (
    <div className="font-[font1] max-sm:mt-[40vh]  pt-5 text-center text-teal-50">
      <div className="text-[9.5vw] max-sm:text-[14vw] max-sm:leading-[7.2vh] uppercase leading-[8vw] flex justify-center items-center">
        L'étincelle
      </div>
      <div className="text-[9.5vw] uppercase max-sm:text-[14vw] max-sm:leading-[7.2vh] leading-[8vw] flex justify-center items-start">
        qui
        <div className="h-[7vw] w-[16vw] max-sm:h-[12vw] max-sm:mt-0 max-sm:w-[24vw] -mt-2 rounded-full overflow-hidden ">
          <video
            src={video}
            autoPlay
            loop
            muted
            className=" h-full  w-full rounded-full object-cover "
          ></video>
        </div>
        génère
      </div>
      <div className="text-[9.5vw] uppercase leading-[8vw]  max-sm:text-[14vw] max-sm:leading-[7.2vh] justify-center items-center">
        la créativité
      </div>
    </div>
  );
};

export default HomeHeroText;
