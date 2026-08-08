import React from "react";

import "./Footer.css";

const Footer = () => (
  <>
    <div className="footer-block"></div>
    <div className="footer">
      <div className="footer-container">
        <p>
          Voting{" "}
          <a
            className="profile"
            href="https://www.eci.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Blockchain
          </a>
          .
        </p>
        <p>
          Made with <i className="Voting" /> {" "}
          <a
            className="profile"
            href="https://www.eci.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Blockchain
          </a>
          .
        </p>
      </div>
    </div>
  </>
);

export default Footer;
