import churchLogo from "../assets/churchlogo.jpeg";
import { Link } from "react-router-dom";

import { MapPin, Phone, Mail } from "lucide-react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

function Footer() {
  const phoneNumbers = ["0481 010 181", "0430 027 451", "0432 248 276"];

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* About the Church */}
        <div className="footer-about">
          <div className="footer-logo">
            <img
              src={churchLogo}
              alt="Jesus Family Church Australia Logo"
              className="footer-church-logo"
            />

            <div>
              <strong>JESUS FAMILY CHURCH</strong>
              <small>AUSTRALIA</small>
            </div>
          </div>

          <p>
            A multicultural Christian church family in Melbourne,
            welcoming people from different cultures, languages
            and backgrounds.
          </p>

          {/* Social Media */}
          <div className="footer-social">
            <h3>Connect With Us</h3>

            <div className="footer-social-icons">
              <a
  href="https://www.facebook.com/p/Jesus-Family-Church-Australia-100066350331399/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Facebook"
>
  <FontAwesomeIcon icon={faFacebookF} />
</a>

<a
  href="https://www.instagram.com/jesusfamilychurchaustralia/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Instagram"
>
  <FontAwesomeIcon icon={faInstagram} />
</a>

<a
  href="https://www.youtube.com/@jesusfamilychurchaustralia9865"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="YouTube"
>
  <FontAwesomeIcon icon={faYoutube} />
</a>
            </div>

            <p>Follow us for worship, messages and church updates.</p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/christian-beliefs">Our Beliefs</Link>
          <Link to="/christian-church-thomastown">
            Visit Our Thomastown Church
          </Link>
          <Link to="/ministries">Ministries</Link>
          <Link to="/whats-happening">What's Happening</Link>
          <Link to="/sermons">Sermons</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/give">Give</Link>
          <Link to="/prayer-request">Prayer Request</Link>
          <Link to="/get-in-touch">Get In Touch</Link>
        </div>

        {/* Contact Details */}
        <div className="footer-column">
          <h3>Contact Us</h3>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Spring+Street+Hall%2C+1+Spring+St%2C+Thomastown+VIC+3074+Australia"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={15} /> Spring Street Hall,
            <br />
            1 Spring St, Thomastown,
            <br />
            VIC 3074, Australia
          </a>

          {phoneNumbers.map((number) => (
            <a key={number} href={`tel:${number.replace(/\s/g, "")}`}>
              <Phone size={15} /> {number}
            </a>
          ))}

          <a href="mailto:jesusfamilychurchaustralia@gmail.com">
            <Mail size={15} /> jesusfamilychurchaustralia@gmail.com
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Jesus Family Church Australia.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

