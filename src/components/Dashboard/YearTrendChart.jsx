import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

function YearTrendChart() {

  const { netflixData } = useContext(DataContext);

  const yearCount = {};

  netflixData.forEach((item) => {

    const year = item.release_year;

    if (!year) return;

    yearCount[year] =
      (yearCount[year] || 0) + 1;

  });

  const data = Object.keys(yearCount)
    .sort((a, b) => a - b)
    .map((year) => ({
      year,
      value: yearCount[year]
    }));

  return (

    <ResponsiveContainer
      width="100%"
      height={250}
    >

      <LineChart data={data}>

        <CartesianGrid
          stroke="#222"
          strokeDasharray="3 3"
        />

        <XAxis
          dataKey="year"
          stroke="#999"
        />

        <YAxis
          stroke="#999"
        />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="value"
          stroke="#E50914"
          strokeWidth={3}
          dot={{ r: 3 }}
        />

      </LineChart>

    </ResponsiveContainer>

  );

}

export default YearTrendChart;