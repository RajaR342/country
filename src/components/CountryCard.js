import { Link } from "react-router-dom";

<div className="country-card" key={country.cca3}>
  <img
    src={country.flags?.png}
    alt={country.name?.common}
  />

  <h3>{country.name?.common}</h3>

  <p>
    <strong>Country Code:</strong> {country.cca3}
  </p>

  <p>
    <strong>Capital:</strong>
    {" "}
    {country.capital?.[0] || "N/A"}
  </p>

  <Link
    to={`/country/${country.cca3}`}
    className="view-btn"
  >
    View Details
  </Link>
</div>