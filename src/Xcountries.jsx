import { useEffect, useState } from "react";

export default function Xcountries() {

    const Card = ({ flag, name }) => {
        return (
            <div className="card" style={{ height: 200, width: 200, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: "1px solid gray", borderRadius: "8px", textAlign: "center" }}>
                <img src={flag} alt="Country Flag" style={{ height: 100, width: 100 }} />
                <h2 style={{ margin: "0", padding: "4px 0" }}>{name}</h2>

            </div>
        );

    }
    const [countries, setCountries] = useState([]);

    useEffect(() => {



        fetch('https://countries-search-data-prod-812920491762.asia-south1.run.app/countries').then(res => res.json()).then(data => setCountries(data)).catch(err => console.error("Error fetching data:", err))

    }, [])

    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, justifyContent: 'center', alignItems: "center" }}>
            {countries.map(country => <Card key={country.name + Math.random()} flag={country.png} name={country.common} />)}
        </div>
    );
}