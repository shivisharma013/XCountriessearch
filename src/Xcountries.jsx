import { useEffect, useState } from "react";

export default function Xcountries() {

    const Card = ({ flag, name }) => {
        return (
            <div className="countryCard" style={{ height: 200, width: 200, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: "1px solid gray", borderRadius: "8px", textAlign: "center" }}>
                <img src={flag} alt="Country Flag" style={{ height: 100, width: 100 }} />
                <h2 style={{ margin: "0", padding: "4px 0" }}>{name}</h2>

            </div>
        );

    }


    const [countries, setCountries] = useState([]);
    const [filteredCountries, setFilteredCountries] = useState([]);



    useEffect(() => {

        fetch('https://countries-search-data-prod-812920491762.asia-south1.run.app/countries').then(res => res.json()).then(data => setCountries(data)).catch(err => console.error("Error fetching data:", err))

    }, [])

    const handleSearch = (e) => {
        console.log(e.target.value)
        setFilteredCountries(countries)
        const filtered = countries.filter((country) => country.common.toLowerCase().includes(e.target.value.toLowerCase()));

        setFilteredCountries(filtered)
        // setCountries(filtered)
        console.log(filtered, "filtered")
        console.log(filteredCountries, "filtered countries")
    }

    return (

        <div>
            <div style={{ width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '0.5rem 0', marginBottom: "1rem", boxShadow: "0px 5px 9px 1px rgb(0 0 0 / 0.2)", backgroundColor: 'rgb(0 0 0 /0.1)' }}>
                <input placeholder="Search for countries" style={{ height: '35px', width: '35vw', }} onChange={(e) => handleSearch(e)} type="text" />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, justifyContent: 'center', alignItems: "center" }}>
                {filteredCountries.length ? (filteredCountries.map(country => <Card key={country.common + Math.random()} flag={country.png} name={country.common} />)) : (countries.map(country => <Card key={country.common + Math.random()} flag={country.png} name={country.common} />))}
            </div>

        </div>

    );
}