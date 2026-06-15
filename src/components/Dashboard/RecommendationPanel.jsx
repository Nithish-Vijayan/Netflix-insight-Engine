import { useState, useContext } from "react";
import { DataContext } from "../../context/DataContext";

function RecommendationPanel() {

  const { netflixData } = useContext(DataContext);

  const [searchTitle, setSearchTitle] = useState("");

  const [results, setResults] = useState([]);

  const generateRecommendations = () => {

    const selected = netflixData.find(
      item =>
        item.title?.toLowerCase()
        === searchTitle.toLowerCase()
    );

    if (!selected) {

      setResults([
        {
          title: "Title not found"
        }
      ]);

      return;

    }

    const selectedGenres =
      selected.listed_in
        ?.split(",")
        .map(g => g.trim()) || [];

    const recommendations = netflixData

      .filter(item => {

        if(item.title === selected.title)
          return false;

        const genres =
          item.listed_in
            ?.split(",")
            .map(g => g.trim()) || [];

        return genres.some(
          genre =>
            selectedGenres.includes(genre)
        );

      })

      .slice(0,5);

    setResults(recommendations);

  };

  return (

    <div>

      <input

        type="text"

        placeholder="Enter movie/show title"

        value={searchTitle}

        onChange={(e)=>
          setSearchTitle(e.target.value)
        }

        className="recommend-input"

      />

      <button

        className="recommend-btn"

        onClick={generateRecommendations}

      >

        Generate Recommendations

      </button>

      <div className="recommend-results">

        {

          results.map((item,index)=>(

            <div

              key={index}

              className="recommend-card"

            >

              <strong>
                {item.title}
              </strong>

              <p>
                {item.listed_in}
              </p>

            </div>

          ))

        }

      </div>

    </div>

  );

}

export default RecommendationPanel;