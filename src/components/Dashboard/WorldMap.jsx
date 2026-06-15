import {
  ComposableMap,
  Geographies,
  Geography
} from "react-simple-maps";

import { netflixData } from "../../data/netflixData";

const geoUrl =
"https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

function WorldMap() {

  const countryCount = (country) =>
    netflixData.filter(d => d.country === country).length;

  return (

    <ComposableMap>

      <Geographies geography={geoUrl}>

        {({ geographies }) =>
          geographies.map(geo => {

            const name = geo.properties.name;

            const value = countryCount(name);

            return (

              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill={
                  value > 0
                    ? "#E50914"
                    : "#222"
                }
                stroke="#333"
              />

            );

          })
        }

      </Geographies>

    </ComposableMap>

  );

}

export default WorldMap;