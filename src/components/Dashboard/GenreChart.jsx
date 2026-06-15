import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

function GenreChart() {

  const { netflixData } = useContext(DataContext);

  const genreCount = {};

  netflixData.forEach((item) => {

    if (!item.listed_in) return;

    item.listed_in.split(",").forEach((genre) => {

      const clean = genre.trim();

      genreCount[clean] =
        (genreCount[clean] || 0) + 1;

    });

  });

  const topGenres = Object.entries(genreCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const maxValue = topGenres[0]?.[1] || 1;

  return (

    <div className="genre-panel">

      {
        topGenres.map(([genre, count], index) => (

          <div
            key={index}
            className="genre-row"
          >

            <div className="genre-header">

              <span>{genre}</span>

              <span>{count}</span>

            </div>

            <div className="genre-track">

              <div
                className="genre-fill"
                style={{
                  width: `${(count / maxValue) * 100}%`
                }}
              />

            </div>

          </div>

        ))
      }

    </div>

  );

}

export default GenreChart;