import React, { use, useState } from 'react';
import Country from '../country/country';
import './countries.css';
const Countries = ({ countriesPromise }) => {
    const [visitedCountries, setVisitedCoutries] = useState([]);
    const handleVisitCountry = (country) => {
        console.log("visited country clicked", country);
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCoutries(newVisitedCountries);
    }

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    return (
        <div>
            <h1>Number of countries: {countries.length}</h1>
            <h3>Total Number of Countries Visited: {visitedCountries.length} </h3>
            <ol className='list-container'>
                {

                    visitedCountries.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)

                }
            </ol>
            <div className='countries'>
                {
                    countries.map(country => <Country key={country.cca3} country={country} handleVisitCountry={handleVisitCountry}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;