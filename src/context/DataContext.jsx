import { createContext, useState } from "react";

export const DataContext = createContext();

export default function DataProvider({ children }) {

  const [netflixData, setNetflixData] = useState([]);

  return (

    <DataContext.Provider value={{
      netflixData,
      setNetflixData
    }}>

      {children}

    </DataContext.Provider>

  );

}