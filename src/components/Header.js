import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="title-card">
        <h1>🌍 Countries Explorer</h1>
        <p>Discover Countries Around the World</p>
      </div>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/countries">Countries</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}

export default Header;