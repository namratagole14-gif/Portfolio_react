import React from "react";
import aboutImg from "../assets/profile.jpg";

function About() {
  return (
    <section className="about">
      <div className="about-wrapper">

        {/* LEFT SIDE */}
        <div className="about-content">
          <div className="top-line"></div>

          <h1>
            ABOUT<span>.</span>
          </h1>
          {/* Line now below heading */}
          <div className="bottom-line"></div>


          <h3>I am passionate about analytics and focused on creating impact.</h3>

<p>
  Hi, I'm <b>Namrata Gole</b>, a dedicated Data Analyst and final year B.Sc. IT student.
</p>

<p>
  I enjoy working with data and turning it into meaningful insights 
  using tools like Excel, Power BI, SQL, and Python.
</p>

<p>
  My goal is to build smart and effective data-driven solutions 
  that help businesses make better decisions.
</p>

          <a
            href="/Namrata_Gole_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn"
          >
            RESUME
          </a>
        </div>

        {/* RIGHT SIDE */}
        <div className="about-image">
          <div className="image-card">
            <img src={aboutImg} alt="Namrata" />
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
