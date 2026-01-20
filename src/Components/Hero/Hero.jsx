import React from "react";
import "./Hero.css";

import instagram from "../../assets/instagram.svg";
import facebook from "../../assets/facebook.svg";
import linkedin from "../../assets/linkdin.svg";
import whatsapp from "../../assets/watsapp.svg";
import user from "../../assets/user.jpeg";

const Hero = () => {
  return (
    <section id="home" className="hero section">
      {/* LEFT CONTENT */}
      <div className="hero-left">
        <h1>
          Hi, I'm <span>Sultan</span>
        </h1>

        <h3>Full Stack Developer</h3>

        <p>
          I build modern, responsive, and user-friendly web applications using
          React JS and modern frontend technologies.
        </p>

        {/* SOCIAL ICONS */}
        <div className="hero-socials">
          <img src={instagram} alt="Instagram" />
          <img src={whatsapp} alt="WhatsApp" />
          <img src={linkedin} alt="LinkedIn" />
          <img src={facebook} alt="Facebook" />
        </div>

        {/* BUTTONS */}
        <div className="hero-buttons">
          <button className="btn-primary">Hire Me</button>
          <button className="btn-secondary">Contact Me</button>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="hero-right">
        <img src={user} alt="Sultan profile" />
      </div>
    </section>
  );
};

export default Hero;
