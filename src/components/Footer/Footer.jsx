import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div>
          <h2>Want to know more?</h2>
          <a className="btn" href="#contact">
            <i className="ri-mail-line"></i>Contact me
          </a>
        </div>
        <div className="footer-side">
          <p>
            Feel free to connect with me. Happy coding <i className="ri-heart-fill"></i>
          </p>
          <div className="socials">
            <span>Follow me</span>
            <a href="https://github.com/Hrithik100" target="_blank" rel="noreferrer" aria-label="GitHub">
              <i className="ri-github-fill"></i>
            </a>
            <a href="https://www.linkedin.com/in/hrithik-hazarika" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <i className="ri-linkedin-box-fill"></i>
            </a>
          </div>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#portfolio">Portfolio</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <p>&copy; {year} Hrithik. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
