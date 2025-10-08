/** @format */

import React from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ten from "../assets/ten.jpg";
import ProjectsCard from "../components/projects/ProjectsCard";

import eleven from "../assets/eleven.jpg";
import fifteen from "../assets/fifteen.jpg";
import fourteen from "../assets/fourteen.jpg";
import girl from "../assets/girl.jpg";
import heart from "../assets/heart.png";
import SiteK72Thumbnail from "../assets/SiteK72Thumbnail.jpg";
import sixteen from "../assets/sixteen.jpg";
import twelve from "../assets/twelve.jpg";
import twenty from "../assets/twenty.jpg";
import twentyone from "../assets/twentyone.jpg";
import twentysix from "../assets/twentysix.gif";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const imageArr = [
  { image1: eleven, image2: fifteen },
  { image1: fourteen, image2: girl },
  { image1: heart, image2: SiteK72Thumbnail },
  { image1: fifteen, image2: sixteen },
  { image1: twelve, image2: twenty },
  { image1: twentyone, image2: twentysix },
  { image1: eleven, image2: girl },
  { image1: fifteen, image2: fourteen },
];
const Projects = () => {
  
  

gsap.registerPlugin(ScrollTrigger);

useGSAP(() => {
  const heroes = document.querySelectorAll(".hero");

  heroes.forEach((hero) => {
    gsap.from(hero, {
      height: "100px",          
      ease: "power3.out",
      scrollTrigger: {
        trigger: hero,
        start: "top 60%",
        end: "top -30%",
        scrub: 2,
        // markers: true,
      },
    });
  });
});


return (
    <div className="P-4">
      <div className="pt-[45vh] ">
        <h2 className="font-[font2]  text-[9.5vw] leading-32 uppercase">
          {" "}
          projets
        </h2>
      </div>
      <div className="lol">
        {imageArr.map((elem, idx) => (
          <div key={idx}  className=" hero w-full h-[550px] mb-4 flex gap-4  px-1 ">
            <ProjectsCard elem={elem} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
