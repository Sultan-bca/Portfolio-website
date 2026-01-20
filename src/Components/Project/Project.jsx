import React from 'react'
import project1 from "../../assets/project1.webp";
import project2 from "../../assets/project2.jpg";
import project3 from "../../assets/project3.webp";
import project4 from "../../assets/project4.avif";
import "./Project.css";
const Project = () => {
  return (
    <section id="project" className="projects section">
    <h1 className="projects-title">Latest Projects</h1>

    <div className="projects-grid">
      {/* PROJECT 1 */}
      <div className="project-box">
        <img src={project1} alt="MERN App" />
        <div className="project-overlay">
          <h3>MERN Stack App</h3>
          <p>Full stack application with authentication & CRUD</p>
        </div>
      </div>

      {/* PROJECT 2 */}
      <div className="project-box">
        <img src={project2} alt="Portfolio" />
        <div className="project-overlay">
          <h3>Portfolio Website</h3>
          <p>Personal portfolio built with React & modern UI</p>
        </div>
      </div>

      {/* PROJECT 3 */}
      <div className="project-box">
        <img src={project3} alt="Dashboard" />
        <div className="project-overlay">
          <h3>Admin Dashboard</h3>
          <p>Interactive dashboard with charts & APIs</p>
        </div>
      </div>

      {/* PROJECT 4 */}
      <div className="project-box">
        <img src={project4} alt="API Project" />
        <div className="project-overlay">
          <h3>REST API Backend</h3>
          <p>Secure backend with JWT & database integration</p>
        </div>
      </div>
    </div>
  </section>
  )
}

export default Project
