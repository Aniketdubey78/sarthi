import React from "react";
import banner from "../assets/Banner.webp";

function Banner() {
  return (
    <div className="relative w-full h-auto overflow-hidden">
      {/* Image */}
      <img
        className="w-full h-full object-cover"
        src={banner}
        alt="bannerimg"
      />

      {/* Wave at bottom */}
      <svg
        className="absolute bottom-0 left-0 w-full h-24"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="#ffffff"
          fillOpacity="1"
          d="M0,224L48,213.3C96,203,192,181,288,165.3C384,149,480,139,576,154.7C672,171,768,213,864,229.3C960,245,1056,235,1152,213.3C1248,192,1344,160,1392,144L1440,128V320H0Z"
        ></path>
      </svg>
    </div>
  );
}

export default Banner;