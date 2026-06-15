import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from "recharts";

import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

function ContentPieChart() {

  const { netflixData } = useContext(DataContext);

  const movies =
    netflixData.filter(
      item => item.type === "Movie"
    ).length;

  const tvShows =
    netflixData.filter(
      item => item.type === "TV Show"
    ).length;

  const total = movies + tvShows;

  const moviePercent =
    ((movies / total) * 100).toFixed(1);

  const tvPercent =
    ((tvShows / total) * 100).toFixed(1);

  const data = [
    {
      name: "Movies",
      value: movies
    },
    {
      name: "TV Shows",
      value: tvShows
    }
  ];

  const COLORS = [
    "#E50914",
    "#2d3138"
  ];

  return (

    <div className="content-chart">

      <div className="donut-chart">

        <ResponsiveContainer
          width="100%"
          height={260}
        >

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              innerRadius={60}
              outerRadius={95}
              paddingAngle={2}
            >

              {
                data.map((entry,index)=>(

                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />

                ))
              }

            </Pie>

          </PieChart>

        </ResponsiveContainer>

        <div className="donut-center">

          <p>Total</p>

          <h2>
            {total.toLocaleString()}
          </h2>

        </div>

      </div>

      <div className="chart-legend">

        <div className="legend-item">

          <span className="dot movie"></span>

          <div>

            <p>Movies</p>

            <small>
              {moviePercent}% ({movies.toLocaleString()})
            </small>

          </div>

        </div>

        <div className="legend-item">

          <span className="dot tv"></span>

          <div>

            <p>TV Shows</p>

            <small>
              {tvPercent}% ({tvShows.toLocaleString()})
            </small>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ContentPieChart;