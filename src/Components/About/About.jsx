import React from "react";
import "./About.css";
import user from "../../assets/user.jpeg";

const About = () => {
  return (
    <section id="about" className="about section">
      {/* LEFT IMAGE */}
      <div className="about-left">
        <img src={user} alt="Sultan profile" />
      </div>

      {/* RIGHT CONTENT */}
      <div className="about-right">
        <h2>About Me</h2>
        <h4>Full Stack Developer</h4>

        <p>
          I’m a passionate Full Stack Developer with experience in building
          responsive, scalable, and user-friendly web applications. I enjoy
          working with modern technologies and turning ideas into real-world
          products.
        </p>

        <p>
          My focus is on writing clean, efficient code and delivering seamless
          user experiences across frontend and backend systems.
        </p>

       

        {/* BUTTON */}
        <button className="btn-primary">More About Me</button>
      </div>
    </section>
  );
};

export default About;
