import { motion } from "framer-motion";
import { useContext } from "react";

import Sidebar from "../components/Dashboard/Sidebar";
import Header from "../components/Dashboard/Header";

import ContentPieChart from "../components/Dashboard/ContentPieChart";
import YearTrendChart from "../components/Dashboard/YearTrendChart";
import GenreChart from "../components/Dashboard/GenreChart";

import RecommendationPanel from "../components/Dashboard/RecommendationPanel";
import AIAnalyst from "../components/Dashboard/AIAnalyst";
import GlobalFootprint from "../components/Dashboard/GlobalFootprint";
import SystemMonitor from "../components/Dashboard/SystemMonitor";

import CSVInsights from "../components/Dashboard/CSVInsights";
import DirectorInsights from "../components/Dashboard/DirectorInsights";
import DatasetHealth from "../components/Dashboard/DatasetHealth";
import { DataContext } from "../context/DataContext";

function Dashboard() {

  const { netflixData } = useContext(DataContext);

  const total = netflixData?.length || 0;

  const movies =
    netflixData?.filter(
      (d) => d.type === "Movie"
    ).length || 0;

  const tvShows =
    netflixData?.filter(
      (d) => d.type === "TV Show"
    ).length || 0;

  const countries =
    new Set(
      netflixData?.map(
        (d) => d.country
      )
    ).size || 0;

  return (

    <div className="dashboard">

      {/* BACKGROUND */}
      <div className="poster-bg"></div>
      <div className="scan-line"></div>

      <div className="particles">
        <span></span><span></span><span></span><span></span>
        <span></span><span></span><span></span><span></span>
      </div>

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div className="dashboard-wrapper">

        <div className="dashboard-top">

          <p className="hero-subtitle">
            Explore Netflix universe with the power of AI 🚀
          </p>

          <Header />

        </div>

        {/* KPI ROW */}

        <div className="stats-grid">

          <motion.div
            className="glass-card stat"
            whileHover={{ scale: 1.03 }}
          >
            <div className="icon">🎬</div>

            <div>
              <small>Total Titles</small>
              <h2>{total.toLocaleString()}</h2>
              <span className="trend up">+12.5%</span>
            </div>

          </motion.div>

          <motion.div
            className="glass-card stat"
            whileHover={{ scale: 1.03 }}
          >
            <div className="icon">🎞️</div>

            <div>
              <small>Movies</small>
              <h2>{movies.toLocaleString()}</h2>
              <span className="trend up">+8.1%</span>
            </div>

          </motion.div>

          <motion.div
            className="glass-card stat"
            whileHover={{ scale: 1.03 }}
          >
            <div className="icon">📺</div>

            <div>
              <small>TV Shows</small>
              <h2>{tvShows.toLocaleString()}</h2>
              <span className="trend down">-2.3%</span>
            </div>

          </motion.div>

          <motion.div
            className="glass-card stat"
            whileHover={{ scale: 1.03 }}
          >
            <div className="icon">🌍</div>

            <div>
              <small>Countries</small>
              <h2>{countries.toLocaleString()}</h2>
              <span className="trend up">+5.6%</span>
            </div>

          </motion.div>

        </div>

        {/* CHARTS */}

        <div className="dashboard-grid">

          <div className="glass-card big-card">
            <h3>Content by Type</h3>
            <ContentPieChart />
          </div>

          <div className="glass-card big-card">
            <h3>Content Added Over Years</h3>
            <YearTrendChart />
          </div>

          <div className="glass-card big-card">
            <h3>Top Genres</h3>
            <GenreChart />
          </div>

        </div>

        {/* AI + FOOTPRINT */}

        <div className="dashboard-grid">

          <div className="glass-card big-card">
            <h3>Global Footprint</h3>
            <GlobalFootprint />
          </div>

          <div className="glass-card big-card">
            <h3>AI Analyst</h3>
            <AIAnalyst />
          </div>

          <div className="glass-card big-card">
            <h3>Recommendations</h3>
            <RecommendationPanel />
          </div>

        </div>

        {/* SYSTEM */}

        <div className="dashboard-grid">

          <div className="glass-card big-card">
            <h3>System Monitor</h3>
            <SystemMonitor />
          </div>

          <div className="glass-card big-card">
            <DirectorInsights />
          </div>

          <div className="glass-card big-card">
            <CSVInsights />
          </div>

        </div>

        {/* STATUS */}

        <div className="dashboard-grid">

          <div className="glass-card big-card">

            <div className="glass-card big-card">

  <h3>Dataset Health</h3>

  <DatasetHealth />

</div>

            <div className="status-center">
              <h1>97%</h1>
              <p>Neural Intelligence Active</p>
            </div>

          </div>

          <div className="glass-card big-card">

            <h3>Live Engine</h3>

            <div className="status-center">
              <h1>ONLINE</h1>
              <p>Netflix Insight OS Running</p>
            </div>

          </div>

        </div>

        <footer className="dashboard-footer">

          Netflix Insight Engine V2.0

          <span>
            Powered by AI Analytics
          </span>

        </footer>

      </div>

    </div>

  );

}

export default Dashboard;