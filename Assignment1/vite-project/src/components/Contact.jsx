import React from "react";
import linkdinLogo from "../assets/linkdin.png";
import GithubLogo from "../assets/Github.png";

const Contact = () => {
  return (
    <section className="contact-section">
      
      <h2 className="contact-title">Get In Touch</h2>

      <p className="contact-description">
        I’m always open to new opportunities, projects, and collaborations—feel free to connect with me anytime
      </p>

      {/* Dashboard */}
      <div className="contact-dashboard">

        <div className="contact-card">
          <span className="emoji">📧</span>
          <div>
            <h4>Email</h4>
            <p>namrata@example.com</p>
          </div>
        </div>

        <div className="contact-card">
          <span className="emoji">📱</span>
          <div>
            <h4>Phone</h4>
            <p>+91 98765 43210</p>
          </div>
        </div>

        <div className="contact-card">
          <span className="emoji">📍</span>
          <div>
            <h4>Location</h4>
            <p>India</p>
          </div>
        </div>

      </div>

      {/* Social Image Links */}
      <div className="social-links">
        <a 
          href="https://www.linkedin.com/in/yourprofile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={linkdinLogo} alt="LinkedIn" className="social-img" />
        </a>

        <a 
          href="https://github.com/yourprofile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={GithubLogo} alt="GitHub" className="social-img" />
        </a>
      </div>

    </section>
  );
};

export default Contact;
