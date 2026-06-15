import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

function DirectorInsights() {

  const { netflixData } = useContext(DataContext);

  const directorCount = {};

  netflixData.forEach((item) => {

    if (!item.director) return;

    item.director.split(",").forEach((director) => {

      const clean = director.trim();

      directorCount[clean] =
        (directorCount[clean] || 0) + 1;

    });

  });

  const topDirectors = Object.entries(directorCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (

    <div>

      <h3>Top Directors</h3>

      {
        topDirectors.map(([name, count], index) => (

          <div
            key={index}
            className="world-row"
          >

            <span>{name}</span>

            <span>{count}</span>

          </div>

        ))
      }

    </div>

  );

}

export default DirectorInsights;