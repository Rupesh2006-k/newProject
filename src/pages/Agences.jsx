/** @format */

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

// images
import CAMILLE from "../assets/CAMILLE.jpg";
import Carl from "../assets/Carl.jpg";
import ChantalG from "../assets/ChantalG.jpg";
import Claire from "../assets/Claire.jpg";
import HugoJoseph from "../assets/HugoJoseph.jpg";
import joel from "../assets/joel.jpg";
import Lawrence from "../assets/Lawrence.jpg";
import MAXIME from "../assets/MAXIME.jpg";
import MEGGIE from "../assets/MEGGIE.jpg";
import MEL from "../assets/MEL.jpg";
import Michele from "../assets/Michele.jpg";
import MyleneS from "../assets/MyleneS.jpg";
import Olivier from "../assets/Olivier.jpg";

const imageArray = [
  CAMILLE,
  Carl,
  ChantalG,
  Claire,
  HugoJoseph,
  joel,
  Lawrence,
  MAXIME,
  MEGGIE,
  MEL,
  Michele,
  MyleneS,
  Olivier,
];

const Agences = () => {
  gsap.registerPlugin(ScrollTrigger);
  const imageDivRef = useRef(null);
  const imageRef = useRef(null);
  useGSAP(() => {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        start: "top 25%",
        end: "top -145%",
        scrub: true,
        pin: true,
        pinSpacing:true,
        pinReparent:true,
        pinType:"transform",
        anticipatePin:1,
        invalidateOnRefresh:true,
        onUpdate: (e) => {
          let imageIndex;
          if (e.progress < 1) {
            imageIndex = Math.floor(e.progress * imageArray.length);
          } else {
            imageIndex = imageArray.length - 1;
          }
          imageRef.current.src = imageArray[imageIndex];
        },
      },
    });
  });

  return (
    <div>
      <div className="section1">
        <div
          ref={imageDivRef}
          className="absolute top-[1vw] left-[30vw] rounded-[20px] overflow-hidden h-[21vw] w-[15vw] "
        >
          <img
            ref={imageRef}
            src={Carl}
            className="h-full w-full object-cover"
            alt="Carl"
          />
        </div>
        <div className="relative font-[font2]">
          <div className="mt-[54vh]">
            <h1 className="text-[20vw] text-center uppercase leading-[18vw]">
              Soixan7e <br />
              Douze
            </h1>
          </div>
          <div className="pl-[40%] mt-2">
            <p className="text-[3.65vw] leading-[3.5vw]">
              &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;
              Notre curiosité nourrit notre créativité. On reste humbles et on
              dit non aux gros egos, même le vôtre. Une marque est vivante. Elle
              a des valeurs, une personnalité, une histoire. Si on oublie ça, on
              peut faire de bons chiffres à court terme, mais on la tue à long
              terme. C’est pour ça qu’on s’engage à donner de la perspective,
              pour bâtir des marques influentes.
            </p>
          </div>
        </div>
      </div>

      <div className="sectin2 h-screen"></div>
    </div>
  );
};

export default Agences;
