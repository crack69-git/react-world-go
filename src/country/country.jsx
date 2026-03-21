import React, { useState } from 'react';
import './country.css';
const Country = ({ country, handleVisitCountry }) => {
    const [visited, setVisited] = useState(false);
    const handleVisit = () => {
        // if (visited) {
        //     setVisited(false);
        // }
        // else {
        //     setVisited(true);
        // }

        setVisited(!visited);
        handleVisitCountry(country);
    }
    return (
        <div className={`country ${visited ? 'country-visited' : ""}`}>
            <img src={country?.flags?.flags?.png} alt={country?.flags?.flags?.alt} />
            <h2>Name: {country.name.common}</h2>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area}{country.area.area > 300000 ? "big country" : "small country"}</p>
            <button className='btn' onClick={handleVisit}>{visited ? "Visited" : "Not Visited"}</button>
        </div>
    );
};

export default Country;