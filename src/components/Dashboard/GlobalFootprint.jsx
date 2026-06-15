import { useContext } from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

import { DataContext } from "../../context/DataContext";

function GlobalFootprint() {

  const { netflixData } = useContext(DataContext);

  const countryCount = {};

  netflixData.forEach((item)=>{

    if(!item.country) return;

    item.country.split(",").forEach((country)=>{

      const clean = country.trim();

      countryCount[clean] =
        (countryCount[clean] || 0) + 1;

    });

  });

  const data = Object.entries(countryCount)

    .sort((a,b)=>b[1]-a[1])

    .slice(0,5)

    .map(([country,count])=>({

      country,
      count

    }));

  return (

    <ResponsiveContainer
      width="100%"
      height={250}
    >

      <BarChart data={data}>

        <XAxis
  dataKey="country"
  angle={-20}
  textAnchor="end"
  height={60}
/>

        <YAxis />

        <Tooltip />

        <Bar
          dataKey="count"
          radius={[10,10,0,0]}
          fill="#E50914"
        />

      </BarChart>

    </ResponsiveContainer>

  );

}

export default GlobalFootprint;