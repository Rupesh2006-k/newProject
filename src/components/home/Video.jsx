/** @format */

import React from "react";
import video from "../../assets/video.mp4";
import HomeHeroText from "./HomeHeroText";
import HomeBottomText from "./HomeBottomText";
const Video = () => {
  return (
    <div className="h-screen w-screen  fixed">
      <video
        autoPlay
        muted
        loop
        className="h-full  w-full object-cover"
        src={video}
      ></video>
    </div>
  );
};

export default Video;
