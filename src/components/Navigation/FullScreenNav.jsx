/** @format */

import React, { useContext, useRef } from "react";
import { RxCross1 } from "react-icons/rx";
import K72 from "../../assets/K72.png";
import "../../index.css";
import MenuThumbnail from "../../assets/MenuThumbnail.jpg";
import { useNavigate } from "react-router";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { NavBarContext } from "../../context/NavContext";
const FullScreenNav = () => {
  let { navOpen, setNavOpen } = useContext(NavBarContext);
  let fullScreenRef = useRef();
  const stairPrentRef = useRef(null);
  useGSAP(() => {
    let tl = gsap.timeline();

    tl.from(".stair", {
      height: 0,
      stagger: {
        amount: -0.25,
      },
    });
    tl.to(stairPrentRef.current, {
      display: "none",
    });

    tl.pause();

    if (navOpen) {
      fullScreenRef.current.style.display = "block";
      tl.play();
    } else {
      fullScreenRef.current.style.display = "none";
      tl.reverse();
    }
  }, [navOpen]);

  return (
    <div ref={fullScreenRef} className="relative z-60">
      <div ref={stairPrentRef} className="h-screen w-full fixed z-20 top-0">
        <div className="h-full w-full flex fixed z-20 top-0">
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div className="w-full absolute top-0 bg-black z-5 h-screen">
        <div className="flex justify-between  w-full px-2">
          <div className=" relative w-40 h-30 ">
            <img src={K72} alt="" className="w-30  invert mb-2" />
          </div>
          <div
            onClick={() => setNavOpen((prev) => !prev)}
            className="h-30 w-30 flex justify-center  items-center"
          >
            <RxCross1 className="h-full w-full invert " />
          </div>
        </div>

        <div className="font-[font2] w-full text-white mt-5 h-[64vh] ">
          <div className="navlink group origin-top flex justify-center items-center relative h-[16.2vh] w-full border-white bg-black border-t overflow-hidden">
            <h1 className="text-[7.2vw] pt-3 ">PROJETS</h1>
            <div className="absolute top-0 left-0 h-full w-full flex justify-center items-center bg-black -translate-y-full group-hover:translate-y-0 transition-all duration-500 overflow-hidden">
              <div className="mainX text-[7.2vw]">
                <div>
                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>
                </div>

                <div>
                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>
                </div>
              </div>
            </div>
          </div>

          <div className="navlink group flex origin-top justify-center items-center relative h-[16.2vh] w-full border-white bg-black <div    border-t overflow-hidden">
            <h1 className="text-[7.2vw] pt-3 ">AGENCES</h1>

            <div className="absolute top-0 left-0 h-full w-full flex justify-center items-center bg-black -translate-y-full group-hover:translate-y-0 transition-all duration-500 overflow-hidden">
              <div className="mainX text-[7.2vw]">
                {/* First Row */}
                <div>
                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>
                </div>

                {/* Duplicate for seamless loop */}
                <div>
                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>
                </div>
              </div>
            </div>
          </div>
          {/* --- Row 1 --- */}
          <div className="navlink group origin-top flex justify-center items-center relative h-[16.2vh] w-full border-white bg-black border-t overflow-hidden">
            <h1 className="text-[7.2vw] pt-3 ">CONTACT</h1>
            <div className="absolute top-0 left-0 h-full w-full flex justify-center items-center bg-black -translate-y-full group-hover:translate-y-0 transition-all duration-500 overflow-hidden">
              <div className="mainX text-[7.2vw]">
                {/* First Row */}
                <div>
                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>
                </div>

                {/* Duplicate for seamless loop */}
                <div>
                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>
                </div>
              </div>
            </div>
          </div>

          <div className="navlink group flex origin-top justify-center items-center relative h-[16.2vh] w-full  bg-black border-y overflow-hidden">
            <h1 className="text-[7.2vw] pt-3 ">BLOGUE</h1>

            <div className="absolute top-0 left-0 h-full w-full flex justify-center items-center bg-black -translate-y-full group-hover:translate-y-0 transition-all duration-500 overflow-hidden">
              <div className="mainX text-[7.2vw]">
                {/* First Row */}
                <div>
                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>
                </div>

                {/* Duplicate for seamless loop */}
                <div>
                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>

                  <div className="ml-3 h-[5.6vw] w-[14vw] bg-black rounded-full overflow-hidden flex justify-center items-center">
                    <img
                      src={MenuThumbnail}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <h1>POUR TOUT VOIR</h1>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-end pb-3 font-[font2] w-full h-[16.7vh] bg-black text-white px-8  border-white/30 text-[0.9vw] font-semibold">
          <div className="flex text-2xl items-center gap-3">
            <span>🌐</span>
            <span>MONTREAL_21:22:03</span>
          </div>

          <div className="flex gap-6 text-[0.8vw]">
            <span>POLITIQUE DE CONFIDENTIALITÉ</span>
            <span>AVIS DE CONFIDENTIALITÉ</span>
            <span>RAPPORT ÉTHIQUE</span>
            <span>OPTIONS DE CONSENTEMENT</span>
          </div>

          <div className="flex gap-3">
            {["FB", "IG", "IN", "BE"].map((item) => (
              <div
                key={item}
                className="px-4 py-1 border border-white font-extrabold rounded-full leading-[1.5vw] pt-2 text-[1.5vw] hover:bg-white hover:text-black transition-all duration-300"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
