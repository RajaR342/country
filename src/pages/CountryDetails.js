import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function CountryDetails() {
  const { code } = useParams();
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/alpha/${code}`)
      .then((res) => res.json())
      .then((data) => setCountry(data[0]))
      .catch((err) => console.log(err));
  }, [code]);

  if (!country) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details-container">

      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="details-card">

        <img
          src={country.flags?.png}
          alt={country.name?.common}
          className="country-flag"
        />

        <h1>{country.name?.common}</h1>

        <div className="details-grid">

          <p>
            <strong>Official Name:</strong>
            {" "}
            {country.name?.official}
          </p>

          <p>
            <strong>Country Code:</strong>
            {" "}
            {country.cca3}
          </p>

          <p>
            <strong>Capital:</strong>
            {" "}
            {country.capital?.[0] || "N/A"}
          </p>

          <p>
            <strong>Region:</strong>
            {" "}
            {country.region}
          </p>

          <p>
            <strong>Sub Region:</strong>
            {" "}
            {country.subregion}
          </p>

          <p>
            <strong>Population:</strong>
            {" "}
            {country.population?.toLocaleString()}
          </p>

          <p>
            <strong>Area:</strong>
            {" "}
            {country.area?.toLocaleString()} km²
          </p>

          <p>
            <strong>Languages:</strong>
            {" "}
            {country.languages
              ? Object.values(country.languages).join(", ")
              : "N/A"}
          </p>

          <p>
            <strong>Currencies:</strong>
            {" "}
            {country.currencies
              ? Object.values(country.currencies)
                  .map((c) => c.name)
                  .join(", ")
              : "N/A"}
          </p>

          <p>
            <strong>Time Zones:</strong>
            {" "}
            {country.timezones?.join(", ")}
          </p>

          <p>
            <strong>Continents:</strong>
            {" "}
            {country.continents?.join(", ")}
          </p>

        </div>

        <h2 className="map-title">
          📍 Country Location
        </h2>

        <iframe
          title="country-map"
          width="100%"
          height="450"
          loading="lazy"
          className="country-map"
          src={`https://maps.google.com/maps?q=${country.latlng?.[0]},${country.latlng?.[1]}&z=5&output=embed`}
        ></iframe>

      </div>
    </div>
  );
}

export default CountryDetails;