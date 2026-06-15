import { useContext, useState } from "react";
import Papa from "papaparse";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../context/DataContext";

function Upload() {

  const { setNetflixData } = useContext(DataContext);

  const [fileName, setFileName] = useState("");

  const navigate = useNavigate();

  const handleFileUpload = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    setFileName(file.name);

    Papa.parse(file, {

      header: true,
      skipEmptyLines: true,

      complete: (results) => {

        setNetflixData(results.data);

        setTimeout(() => {

          navigate("/dashboard");

        }, 1000);

      }

    });

  };

  return (

    <div className="upload-page">

      <div className="upload-box">

        <h1>NETFLIX DATA VAULT</h1>

        <p>
          Upload your Netflix CSV Dataset
        </p>

        <label className="upload-btn">

          Choose CSV File

          <input
            type="file"
            accept=".csv"
            hidden
            onChange={handleFileUpload}
          />

        </label>

        {fileName && (

          <div className="file-loaded">

            Loaded: {fileName}

          </div>

        )}

      </div>

    </div>

  );

}

export default Upload;