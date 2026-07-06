import React from "react";

function About() {
  return (
    <div className="about-page">

      <div className="about-hero">
        <h1>🌍 About Countries Explorer</h1>
        <p>
          Countries Explorer is a modern React web application that helps users
          discover information about countries around the world using real-time
          data from the REST Countries API.
        </p>
      </div>

      <div className="about-section">
        <h2>✨ Key Features</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>🌎 Explore Countries</h3>
            <p>
              Browse all countries from every continent with beautiful flag
              cards and quick information.
            </p>
          </div>

          <div className="feature-card">
            <h3>🔍 Smart Search</h3>
            <p>
              Search countries instantly by country name, code, capital city,
              or language.
            </p>
          </div>

          <div className="feature-card">
            <h3>📊 Detailed Information</h3>
            <p>
              View population, area, region, currencies, languages,
              timezones, and more.
            </p>
          </div>

          <div className="feature-card">
            <h3>🗺 Interactive Map</h3>
            <p>
              Explore the geographical location of each country through
              embedded maps.
            </p>
          </div>

        </div>
      </div>

      <div className="about-section">
        <h2>📋 Information Available</h2>

        <div className="info-grid">
          <span>🏳 Country Name</span>
          <span>🏛 Official Name</span>
          <span>📍 Capital City</span>
          <span>🌎 Region</span>
          <span>👥 Population</span>
          <span>📐 Area</span>
          <span>🔤 Country Code</span>
          <span>🗣 Languages</span>
          <span>💰 Currency</span>
          <span>⏰ Time Zones</span>
        </div>
      </div>

      <div className="about-section">
        <h2>💻 Technologies Used</h2>

        <div className="tech-grid">
          <div className="tech-card">React JS</div>
          <div className="tech-card">React Router</div>
          <div className="tech-card">REST Countries API</div>
          <div className="tech-card">JavaScript ES6</div>
          <div className="tech-card">HTML5</div>
          <div className="tech-card">CSS3</div>
        </div>
      </div>

      <div className="about-footer-card">
        <h2>🚀 Our Mission</h2>
        <p>
          To provide a simple and interactive platform for learning about
          countries, cultures, geography, and global information through a
          modern web experience.
        </p>
      </div>

    </div>
  );
}

export default About;