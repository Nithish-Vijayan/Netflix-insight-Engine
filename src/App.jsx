import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";

import ContentLab from "./pages/ContentLab";
import GlobalFootprintPage from "./pages/GlobalFootprintPage";
import AIAnalystPage from "./pages/AIAnalystPage";
import TimelinePage from "./pages/TimelinePage";

function App() {
  return (
    <Routes>

  <Route
    path="/"
    element={<Upload />}
  />

  <Route path="/dashboard" element={<Dashboard />} />
<Route path="/content-lab" element={<ContentLab />} />
<Route path="/global-footprint" element={<GlobalFootprintPage />} />
<Route path="/ai-analyst" element={<AIAnalystPage />} />
<Route path="/timeline" element={<TimelinePage />} />


</Routes>
  );
}

export default App;