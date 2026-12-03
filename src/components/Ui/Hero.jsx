import React from "react";
import CountUp from "react-countup";
import ProImg from "../../assets/images/profile.png";
import resume from "../../assets/pdf/Hrithik_Hazarika_Resume.pdf";

const YEARS_OF_EXPERIENCE = 3;

const Hero = () => (
  <section className="hero" id="about">
    <div className="wrap hero-grid">
      <div className="hero-copy">
        <h1>I'm Hrithik Hazarika, a front-end developer.</h1>
        <p className="lead">
          I'm a Frontend Developer with 3 years of experience building modern,
          responsive, and user-friendly web and mobile applications. I
          specialize in JavaScript, React.js, React Native, TypeScript, and
          Redux Toolkit, with working knowledge of Node.js, Express.js, and
          backend integration. I'm passionate about writing clean, maintainable
          code and continuously improving my skills.
        </p>
        <div className="hero-actions">
          <a className="btn" href={resume} target="_blank" rel="noreferrer">
            <i className="ri-file-download-line"></i>Resume
          </a>
          <a className="text-link" href="#portfolio">
            See portfolio
          </a>
        </div>
        <div className="socials">
          <span>Follow me</span>
          <a
            href="https://github.com/Hrithik100"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <i className="ri-github-fill"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/hrithik-hazarika/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <i className="ri-linkedin-box-fill"></i>
          </a>
        </div>
      </div>

      <figure className="portrait">
        <img src={ProImg} alt="Portrait of Hrithik Hazarika" />
        <figcaption className="badge">
          <b>
            <CountUp
              start={0}
              end={YEARS_OF_EXPERIENCE}
              duration={2}
              suffix="+"
            />
          </b>
          <span>years of experience</span>
        </figcaption>
      </figure>
    </div>
  </section>
);

export default Hero;
