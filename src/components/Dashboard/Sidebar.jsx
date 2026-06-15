import { motion } from "framer-motion";
import { Link } from "react-router-dom";
function Sidebar() {

  const menuItems = [

  {
    title: "Dashboard",
    path: "/dashboard"
  },

  {
    title: "Content Lab",
    path: "/content-lab"
  },

  {
    title: "Global Footprint",
    path: "/global-footprint"
  },

  {
    title: "AI Analyst",
    path: "/ai-analyst"
  },

  {
    title: "Timeline Engine",
    path: "/timeline"
  }

];

  return (

    <motion.div

      className="sidebar"

      initial={{ x: -200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}

    >

      {/* LOGO SECTION */}
      <div className="sidebar-logo">

        <h1>NETFLIX</h1>

        <p>INSIGHT ENGINE V2.0</p>

      </div>

      {/* AI PANEL */}
      <div className="ai-commander">

        <h3>🤖 AI COMMANDER</h3>

        <span>● SYSTEM ONLINE</span>

      </div>

      {/* MENU */}
      <div className="sidebar-menu">

        {
  menuItems.map((item, index) => (

    <Link
      key={index}
      to={item.path}
      className={
        index === 0
        ? "menu-item active"
        : "menu-item"
      }
    >

      {item.title}

    </Link>

  ))
}

      </div>

      {/* STATUS PANEL */}
      <div className="sidebar-footer">

        <div className="status-green">
          🟢 SYSTEMS OPERATIONAL
        </div>

      </div>

    </motion.div>

  );

}

export default Sidebar;