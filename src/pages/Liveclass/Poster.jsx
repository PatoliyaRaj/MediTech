import React from "react";
import Image2 from "../../shared/svgicons/Liveclassposter22.jpg";

export function Poster() {
  return (
    <>
      <div
        className="w-full h-auto md:h-[50vh] lg:h-[60vh] max-h-[600px] overflow-hidden rounded-xl poster-soft-float mt-[10px]
  shadow-[15px_20px_35px_rgba(157,151,151,0.4)] dark:shadow-[15px_20px_45px_rgba(255,255,255,0.5)] dark:shadow-2xl
  transition-shadow duration-700
"
      >
        <div className="relative w-full h-full  ">
          <img
            src={Image2}
            alt="Liveclassposter22"
            className="w-full h-full object-cover object-center rounded-md shadow-md   dark:shadow-[0_20px_45px_rgba(255,255,255,0.)]
  transition-shadow duration-700"
          />
        </div>
      </div>
    </>
  );
}
