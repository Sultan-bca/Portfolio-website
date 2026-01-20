import React from "react";
import "./Contact.css";

import instagram from "../../assets/instagram.svg";
import facebook from "../../assets/facebook.svg";
import linkedin from "../../assets/linkdin.svg";
import whatsapp from "../../assets/watsapp.svg";

const Contact = () => {
  return (
    <section id="contact" className="contact section">
      {/* SECTION HEADING */}
      <div className="contact-heading">
        <h2>Contact</h2>
        <p>Let’s connect and build something together</p>
      </div>

      <div className="contact-container">
        {/* LEFT SIDE */}
        <div className="contact-left">
          <h1>Let’s Work Together</h1>
          <p>
            I’m always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>

          <div className="contact-info">
            <p><strong>Phone:</strong> +91 XXXXXXXX</p>
            <p><strong>Email:</strong> sultan@email.com</p>
          </div>

          <div className="contact-socials">
            <img src={instagram} alt="Instagram" />
            <img src={whatsapp} alt="WhatsApp" />
            <img src={linkedin} alt="LinkedIn" />
            <img src={facebook} alt="Facebook" />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="contact-right">
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" placeholder="Enter your name" />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="Enter your email" />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" placeholder="Subject" />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows="4"
                placeholder="Write your message..."
              ></textarea>
            </div>

            <button type="submit" className="contact-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
