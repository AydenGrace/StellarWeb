import React from "react";
import "./Fog.css";
export default function Fog() {
  return (
    <div className="fogwrapper opacity-20">
      <div
        id="foglayer_01"
        className="fog bg-linear-0 from-transparent to-white"
      >
        <div className="image01 mix-blend-difference"></div>
        <div className="image02 mix-blend-difference"></div>
      </div>
      <div
        id="foglayer_02"
        className="fog mix-blend-overlay bg-linear-0 from-transparent to-white"
      >
        <div className="image01 mix-blend-difference"></div>
        <div className="image02 mix-blend-difference"></div>
      </div>
      <div
        id="foglayer_03"
        className="fog mix-blend-overlay bg-linear-0 from-transparent to-white"
      >
        <div className="image01 mix-blend-difference"></div>
        <div className="image02 mix-blend-difference"></div>
      </div>
    </div>
  );
}
