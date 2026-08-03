import { Routes, Route } from "react-router";
import HomePage from "./pages/home";
import KilimanjaroRoutesPage from "./pages/routes";
import KilimanjaroRouteDetailPage from "./pages/routes/detail";
import SafariRoutesPage from "./pages/safari";
import SafariRouteDetailPage from "./pages/safari/detail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/routes" element={<KilimanjaroRoutesPage />} />
      <Route path="/routes/:id" element={<KilimanjaroRouteDetailPage />} />
      <Route path="/safaris" element={<SafariRoutesPage />} />
      <Route path="/safari" element={<SafariRoutesPage />} />
      <Route path="/safaris/:id" element={<SafariRouteDetailPage />} />
      <Route path="/safari/:id" element={<SafariRouteDetailPage />} />
    </Routes>
  );
}

export default App;
