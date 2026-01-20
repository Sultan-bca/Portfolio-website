import React from 'react'
import "./Service.css";

const Service = () => {
  return (
    <section id="services" className="services section">
      <h2 className="services-title">My Services</h2>
      <p className="services-subtitle">
        What I offer as a Full Stack Developer
      </p>

      <div className="services-container">
        {/* SERVICE 1 */}
        <div className="service-card">
          <h3>Frontend Development</h3>
          <p>
            I build modern, responsive, and interactive user interfaces using
            React, JavaScript, HTML, and CSS with a strong focus on user
            experience.
          </p>
        </div>

        {/* SERVICE 2 */}
        <div className="service-card">
          <h3>Backend Development</h3>
          <p>
            I develop secure and scalable backend applications using Node.js,
            Express, REST APIs, authentication, and server-side logic.
          </p>
        </div>

        {/* SERVICE 3 */}
        <div className="service-card">
          <h3>Full Stack Web Apps</h3>
          <p>
            I create complete end-to-end web applications by seamlessly
            integrating frontend, backend, APIs, and databases.
          </p>
        </div>

        {/* SERVICE 4 */}
        <div className="service-card">
          <h3>Database & API Integration</h3>
          <p>
            I design and manage databases and integrate third-party APIs,
            ensuring performance, security, and scalability.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Service

