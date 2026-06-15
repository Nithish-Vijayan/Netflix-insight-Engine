import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

function DatasetHealth() {

  const { netflixData } = useContext(DataContext);

  const totalRows = netflixData.length;

  const missingCountry =
    netflixData.filter(
      item => !item.country || item.country.trim() === ""
    ).length;

  const missingDirector =
    netflixData.filter(
      item => !item.director || item.director.trim() === ""
    ).length;

  const uniqueGenres = new Set();

  netflixData.forEach(item => {

    if (!item.listed_in) return;

    item.listed_in.split(",").forEach(genre => {

      uniqueGenres.add(genre.trim());

    });

  });

  const uniqueCountries = new Set();

  netflixData.forEach(item => {

    if (!item.country) return;

    item.country.split(",").forEach(country => {

      uniqueCountries.add(country.trim());

    });

  });

  return (

    <div className="dataset-health">

      <div className="health-row">
        <span>Total Rows</span>
        <strong>{totalRows}</strong>
      </div>

      <div className="health-row">
        <span>Missing Countries</span>
        <strong>{missingCountry}</strong>
      </div>

      <div className="health-row">
        <span>Missing Directors</span>
        <strong>{missingDirector}</strong>
      </div>

      <div className="health-row">
        <span>Unique Genres</span>
        <strong>{uniqueGenres.size}</strong>
      </div>

      <div className="health-row">
        <span>Unique Countries</span>
        <strong>{uniqueCountries.size}</strong>
      </div>

    </div>

  );

}

export default DatasetHealth;