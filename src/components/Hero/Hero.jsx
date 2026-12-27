import React from "react";
import bendLine from "./assets/bend-line.svg";
import heroImg from "./assets/hero.svg";
import { logo1, logo2, logo3, logo4, logo5 } from "./assets";
import "./Hero.css";

const Hero = () => {
  const logos = [logo1, logo2, logo3, logo4, logo5];
  return (
    <>
      <div className="hero">
        <div className="hero-left">
          <h2>We’re here to Increase your Productivity</h2>
          <img src={bendLine} alt="Bend Line" />
          <p>
            Let's make your work more organize and easily using the Taskio
            Dashboard with many of the latest featuresin managing work every
            day.
          </p>
          <div className="btns">
            <button className="tryBtn">Try free trial</button>
            <button className="demoBtn">
              <i class="fa-regular fa-circle-play"></i> View Demo
            </button>
          </div>
        </div>
        <div className="hero-right">
          <img src={heroImg} alt="Hero" />
        </div>
      </div>
      <br />
      <br />
      <div className="teams">
        <h2>More than 25,000 teams use Collabs</h2>
        <div className="logos">
          {logos.map((logo) => (
            <img src={logo} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Hero;
