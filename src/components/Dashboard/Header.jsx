import { motion } from "framer-motion";

function Header() {

  return (

    <motion.div

      className="dashboard-header"

      initial={{
        opacity: 0,
        y: -40
      }}

      animate={{
        opacity: 1,
        y: 0
      }}

      transition={{
        duration: 0.8
      }}

    >

      {/* LEFT */}

      <div className="welcome-section">

        <p className="welcome-text">
          Welcome back,
        </p>

       <h1>
  Netflix Insight{" "}
  <span className="ai-text">
    Engine
  </span>
</h1>

      </div>

      {/* RIGHT */}

      <div className="header-actions">

        <input
          type="text"
          placeholder="Search anything..."
          className="dashboard-search"
        />

        <div className="notification">
          🔔
        </div>

      </div>

    </motion.div>

  );

}

export default Header;