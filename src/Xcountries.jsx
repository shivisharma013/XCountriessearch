import { useEffect, useState } from "react";

export default function Xcountries() {
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch countries once
  useEffect(() => {
    fetch('https://countries-search-data-prod-812920491762.asia-south1.run.app/countries')
      .then(res => res.json())
      .then(data => setCountries(data))
      .catch(err => console.error("Error fetching data:", err));
  }, []);

  // Filter countries based on search term
  const filteredCountries = countries.filter(country =>
    country.common.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Card component
  const Card = ({ flag, name }) => (
    <div
      className="countryCard"
      style={{
        height: 200,
        width: 200,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid gray",
        borderRadius: "8px",
        textAlign: "center"
      }}
    >
      <img src={flag} alt={`${name} Flag`} style={{ height: 100, width: 100 }} />
      <h2 style={{ margin: "0", padding: "4px 0" }}>{name}</h2>
    </div>
  );

  return (
    <div>
      {/* Search Input */}
      <div
        style={{
          width: '100vw',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0.5rem 0',
          marginBottom: "1rem",
          boxShadow: "0px 5px 9px 1px rgb(0 0 0 / 0.2)",
          backgroundColor: 'rgb(0 0 0 /0.1)'
        }}
      >
        <input
          placeholder="Search for countries"
          style={{ height: '35px', width: '35vw' }}
          type="text"
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      {/* Country Cards */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, justifyContent: 'center', alignItems: "center" }}>
        {filteredCountries.length > 0 ? (
          filteredCountries.map(country => (
            <Card key={country.common} flag={country.png} name={country.common} />
          ))
        ) : (
          <p>No results found</p> // Optional, can also leave blank for test
        )}
      </div>
    </div>
  );
}
