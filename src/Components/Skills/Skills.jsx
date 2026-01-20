import React from "react";
import "./Skills.css";

const Skills = () => {
  return (
    <section id="skills" className="skills section">
      <h2 className="skills-title">My Skills</h2>
      <p className="skills-subtitle">
        Technical expertise & professional strengths
      </p>

      <div className="skills-wrapper">
        {/* LEFT SIDE – TECHNICAL SKILLS */}
        <div className="skills-left">
          <h3>Technical Skills</h3>

          <div className="skill-bar">
            <p>React JS</p>
            <div className="bar">
              <span style={{ width: "92%" }}></span>
            </div>
          </div>

          <div className="skill-bar">
            <p>JavaScript</p>
            <div className="bar">
              <span style={{ width: "88%" }}></span>
            </div>
          </div>

          <div className="skill-bar">
            <p>Node.js</p>
            <div className="bar">
              <span style={{ width: "82%" }}></span>
            </div>
          </div>

          <div className="skill-bar">
            <p>Express.js</p>
            <div className="bar">
              <span style={{ width: "78%" }}></span>
            </div>
          </div>

          <div className="skill-bar">
            <p>MongoDB</p>
            <div className="bar">
              <span style={{ width: "75%" }}></span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE – PERSONAL SKILLS */}
        <div className="skills-right">
          <h3>Personal Skills</h3>

          <div className="circle-skills">
            <div className="circle" style={{ "--percent": "90%" }}>
              <span>90%</span>
              <p>Communication</p>
            </div>

            <div className="circle" style={{ "--percent": "85%" }}>
              <span>85%</span>
              <p>Problem Solving</p>
            </div>

            <div className="circle" style={{ "--percent": "80%" }}>
              <span>80%</span>
              <p>Team Work</p>
            </div>

            <div className="circle" style={{ "--percent": "75%" }}>
              <span>75%</span>
              <p>Time Management</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
