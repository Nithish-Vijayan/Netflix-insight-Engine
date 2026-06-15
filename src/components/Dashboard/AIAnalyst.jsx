import { useState, useContext } from "react";
import { DataContext } from "../../context/DataContext";

function AIAnalyst() {

  const { netflixData } = useContext(DataContext);

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const analyze = () => {

    const q = question.toLowerCase();

    if(q.includes("movie")){

      const movies =
        netflixData.filter(
          item => item.type === "Movie"
        ).length;

      setAnswer(
        `There are ${movies} movies in the dataset.`
      );

      return;
    }
    if(q.includes("genre")){

  const genreCount = {};

  netflixData.forEach((item)=>{

    if(!item.listed_in) return;

    item.listed_in.split(",").forEach((genre)=>{

      const clean = genre.trim();

      genreCount[clean] =
        (genreCount[clean] || 0) + 1;

    });

  });

  const topGenre = Object.entries(genreCount)
    .sort((a,b)=>b[1]-a[1])[0];

  setAnswer(
    `The most popular genre is ${topGenre[0]} with ${topGenre[1]} titles.`
  );

  return;
}

    if(q.includes("tv")){

      const shows =
        netflixData.filter(
          item => item.type === "TV Show"
        ).length;

      setAnswer(
        `There are ${shows} TV Shows in the dataset.`
      );

      return;
    }
    if(
  q.includes("top country") ||
  q.includes("most content")
){

  const countryCount = {};

  netflixData.forEach((item)=>{

    if(!item.country) return;

    item.country.split(",").forEach((country)=>{

      const clean = country.trim();

      countryCount[clean] =
        (countryCount[clean] || 0) + 1;

    });

  });

  const topCountry = Object.entries(countryCount)
    .sort((a,b)=>b[1]-a[1])[0];

  setAnswer(
    `${topCountry[0]} produces the highest amount of Netflix content with ${topCountry[1]} titles.`
  );

  return;
}
if(
  q.includes("india") ||
  q.includes("indian")
){

  let count = 0;

  netflixData.forEach((item)=>{

    if(
      item.country &&
      item.country.includes("India")
    ){
      count++;
    }

  });

  setAnswer(
    `The dataset contains ${count} titles associated with India.`
  );

  return;
}

    if(
  q.includes("country") ||
  q.includes("countries") ||
  q.includes("nation")
){

  const countriesSet = new Set();

  netflixData.forEach((item) => {

    if (!item.country) return;

    item.country.split(",").forEach((c) => {

      const clean = c.trim();

      if (clean) countriesSet.add(clean);

    });

  });

  setAnswer(
    `The dataset contains content from ${countriesSet.size} countries.`
  );

  return;
}

    setAnswer(
      "Try asking about movies, tv shows or countries."
    );

  };
  const askTopCountry = () => {

  const countryCount = {};

  netflixData.forEach((item)=>{

    if(!item.country) return;

    item.country.split(",").forEach((country)=>{

      const clean = country.trim();

      countryCount[clean] =
        (countryCount[clean] || 0) + 1;

    });

  });

  const topCountry =
    Object.entries(countryCount)
      .sort((a,b)=>b[1]-a[1])[0];

  setAnswer(
    `${topCountry[0]} has the highest content count with ${topCountry[1]} titles.`
  );

};
const askTopDirector = () => {

  const directorCount = {};

  netflixData.forEach((item) => {

    if (!item.director) return;

    item.director.split(",").forEach((director) => {

      const clean = director.trim();

      directorCount[clean] =
        (directorCount[clean] || 0) + 1;

    });

  });

  const topDirector =
    Object.entries(directorCount)
      .sort((a, b) => b[1] - a[1])[0];

  setAnswer(
    `${topDirector[0]} is the most featured director with ${topDirector[1]} titles.`
  );

};
const askIndianContent = () => {

  let count = 0;

  netflixData.forEach((item) => {

    if (
      item.country &&
      item.country.includes("India")
    ) {
      count++;
    }

  });

  setAnswer(
    `The dataset contains ${count} titles associated with India.`
  );

};
const askActionMovies = () => {

  let count = 0;

  netflixData.forEach((item) => {

    if (
      item.listed_in &&
      item.listed_in.includes("Action")
    ) {
      count++;
    }

  });

  setAnswer(
    `There are ${count} Action-related titles in the dataset.`
  );

};
  

  return (

    <div>

      <input
        className="ai-search"
        placeholder="Ask Netflix AI..."
        value={question}
        onChange={(e)=>setQuestion(e.target.value)}
      />

      <button
        className="ai-btn"
        onClick={analyze}
      >
        Analyze
      </button>

      <div className="ai-tags">

        <span onClick={askTopDirector}>
  Top Directors
</span>
        <span onClick={askTopCountry}>
  Top Countries
</span>
        <span onClick={askActionMovies}>
  Action Movies
</span>
        <span onClick={askIndianContent}>
  Indian Content
</span>

      </div>

      <div className="ai-response">

        {answer}

      </div>

    </div>

  );

}

export default AIAnalyst;