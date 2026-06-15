import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

function InsightCard() {

  const { netflixData } = useContext(DataContext);

  const total = netflixData.length;

  return (

    <div className="insight-card">

      <h3>AI Dataset Insight</h3>

      <p>
        Dataset contains {total} records.
      </p>

      <p>
        AI engine successfully processed uploaded content.
      </p>

    </div>

  );

}

export default InsightCard;