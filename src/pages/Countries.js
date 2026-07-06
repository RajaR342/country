import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Countries() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  const religions = {
    India: "Hinduism",
    Pakistan: "Islam",
    Italy: "Christianity",
    Thailand: "Buddhism",
    Japan: "Shinto & Buddhism",
    Nepal: "Hinduism",
    "Saudi Arabia": "Islam",
    "Sri Lanka": "Buddhism",
    USA: "Christianity",
  };

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,cca3,capital,population,languages,translations"
    )
      .then((res) => res.json())
      .then((data) => setCountries(data))
      .catch((err) => console.log(err));
  }, []);

  const filteredCountries = countries.filter((country) => {
    const name = country.name?.common?.toLowerCase() || "";
    const code = country.cca3?.toLowerCase() || "";
    const capital = country.capital?.[0]?.toLowerCase() || "";

    return (
      name.includes(search.toLowerCase()) ||
      code.includes(search.toLowerCase()) ||
      capital.includes(search.toLowerCase())
    );
  });

  return (
    <div className="countries-page">
      <h1 className="page-title">🌍 Countries Explorer</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search Country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="countries-grid">
        {filteredCountries.map((country) => (
          <Link
            key={country.cca3}
            to={`/country/${country.cca3}`}
            className="country-link"
          >
            <div className="country-card">
              <img
                src={country.flags?.png}
                alt={country.name?.common}
              />

              <h3>{country.name?.common}</h3>

              <p>
                <strong>Country Code:</strong>{" "}
                {country.cca3}
              </p>

              <p>
                <strong>Capital:</strong>{" "}
                {country.capital?.[0] || "N/A"}
              </p>

              <p>
                <strong>Population:</strong>{" "}
                {country.population?.toLocaleString()}
              </p>

              <p>
                <strong>Languages:</strong>{" "}
                {country.languages
                  ? Object.values(country.languages).join(", ")
                  : "N/A"}
              </p>

              <p>
                <strong>Religion:</strong>{" "}
                {religions[country.name?.common] ||
                  "Not Available"}
              </p>

              <p>
                <strong>French Translation:</strong>{" "}
                {country.translations?.fra?.common ||
                  "N/A"}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Countries;