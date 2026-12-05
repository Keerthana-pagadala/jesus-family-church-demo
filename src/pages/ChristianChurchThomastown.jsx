
import { Link } from "react-router-dom";
import aboutImage from "../assets/gallery/about.jpg";

const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "Spring Street Hall, 1 Spring Street, Thomastown VIC 3074"
  );

function ChristianChurchThomastown() {
  return (
    <div className="about-page cct-page">
      <section
        className="about-hero"
        style={{ backgroundImage: `url(${aboutImage})` }}
      >
        <div className="about-container">
          <p className="about-label">
            JESUS FAMILY CHURCH AUSTRALIA
          </p>

          <h1>A Christian Church in Thomastown, Melbourne</h1>

          <p className="about-intro">
            You are welcome here. Join our multicultural church family for
            Sunday worship in Thomastown, whatever language you speak and
            wherever you come from.
          </p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <p className="section-label">JOIN US THIS SUNDAY</p>
          <h2>Sunday Worship Service</h2>

          <div className="cct-service-details">
            <p>
              <strong>When:</strong> Sundays, 2:30 PM to 4:30 PM
            </p>
            <p>
              <strong>Where:</strong> Spring Street Hall, 1 Spring Street,
              Thomastown, VIC 3074
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a
                className="cct-email-link"
                href="mailto:jesusfamilychurchaustralia@gmail.com"
              >
                jesusfamilychurchaustralia@gmail.com
              </a>
            </p>
          </div>

          <p>
            Whether you are new to Melbourne, looking for a church near home,
            or simply curious about faith, we would love to meet you. Come as
            you are and join us for worship, prayer and fellowship.
          </p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <p className="section-label">ALL ARE WELCOME</p>
          <h2>A Multicultural Church in Melbourne</h2>

          <p>
            Jesus Family Church Australia is a multicultural church in
            Melbourne, and people of every language and cultural background
            are welcome. We warmly welcome those who speak Telugu, Tamil,
            Malayalam, Hindi, English and Sinhala.
          </p>

          <p>
            If you are looking for an Indian church in Melbourne, or a Telugu
            church or Tamil church in Melbourne, you will find a caring
            community here that understands what it is like to look for a
            spiritual home far from where you grew up.
          </p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <p className="section-label">OUR CHURCH FAMILY</p>
          <h2>Led by Senior Pastor and Founder Edward Wesley</h2>

          <p>
            Our church was founded by Senior Pastor Edward Wesley. Together we
            gather to worship, pray and grow in faith, and to support one
            another. You can read more about our vision on our{" "}
            <Link to="/about">About page</Link>, learn what we believe on our{" "}
            <Link to="/christian-beliefs">Christian Beliefs page</Link>, or
            see our <Link to="/ministries">ministries</Link> and{" "}
            <Link to="/whats-happening">upcoming events</Link>.
          </p>

          <p>
            If you would like us to pray with you, you can send us a{" "}
            <Link to="/prayer-request">prayer request</Link>.
          </p>
        </div>
      </section>

      <section className="about-closing">
        <div className="about-container">
          <h2>Come and Worship With Us</h2>

          <p>
            We would be glad to welcome you and your family this Sunday at
            Spring Street Hall.
          </p>

          <div className="cct-actions">
            <a
              href={directionsUrl}
              className="about-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions
            </a>

            <Link to="/get-in-touch" className="about-button">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ChristianChurchThomastown;
