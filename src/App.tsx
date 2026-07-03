import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BottomNav from "./components/BottomNav";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Detail from "./pages/Detail";
import EventDetail from "./pages/EventDetail";
import MapView from "./pages/MapView";
import Saved from "./pages/Saved";
import Profile from "./pages/Profile";
import TourCustomizer from "./pages/TourCustomizer";
import { SavedProvider } from "./context/SavedContext";

export default function App() {
  return (
    <SavedProvider>
      <Router>
        <div className="max-w-md mx-auto bg-khmer-cream min-h-screen relative shadow-2xl overflow-hidden">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Explore />} />
            <Route path="/place/:id" element={<Detail />} />
            <Route path="/event/:id" element={<EventDetail />} />
            <Route path="/tour/:id" element={<TourCustomizer />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/saved" element={<Saved />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
          <BottomNav />
        </div>
      </Router>
    </SavedProvider>
  );
}
