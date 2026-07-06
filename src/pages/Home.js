import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      <section className="hero">

        <h1>🌍 Welcome to Countries Explorer</h1>

        <p>
          Discover countries from around the world with detailed
          information including capital cities, population,
          regions, country codes, and national flags.
        </p>

        <Link to="/countries" className="explore-btn">
          Explore Countries
        </Link>

      </section>

      <section className="features">

        <h2>Why Use Countries Explorer?</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>🌎 Explore Countries</h3>
            <p>
              Browse and learn about countries from every continent.
            </p>
          </div>

          <div className="feature-card">
            <h3>🔍 Smart Search</h3>
            <p>
              Search countries by name, country code, or capital city.
            </p>
          </div>

          <div className="feature-card">
            <h3>📊 Detailed Information</h3>
            <p>
              View population, region, area, official name, and more.
            </p>
          </div>

          <div className="feature-card">
            <h3>🏳️ Country Flags</h3>
            <p>
              Explore national flags and country identities visually.
            </p>
          </div>

        </div>
      </section>

      <section className="about-home">

        <h2>About This Website</h2>

        <p>
          Countries Explorer is a React-based web application that
          fetches real-time country information using the REST Countries API.
          The platform helps users learn about countries, capitals,
          populations, regions, and other important details through
          an easy-to-use interface.
        </p>

      </section>

    </div>
  );
}

export default Home;