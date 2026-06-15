import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

function CSVInsights() {

  const { netflixData } = useContext(DataContext);

  const total = netflixData?.length || 0;

  const movies =
    netflixData?.filter(d => d.type === "Movie").length || 0;

  const tv =
    netflixData?.filter(d => d.type === "TV Show").length || 0;

  return (

    <div className="csv-panel">

      <h3>Live Dataset Engine</h3>

      <p>Total Rows: {total}</p>
      <p>Movies: {movies}</p>
      <p>TV Shows: {tv}</p>

    </div>

  );

}

export default CSVInsights;