import "./App.css";
import "leaflet/dist/leaflet.css";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomeLayout from "./components/Layout";
import Homepage from "./pages/Homepage";
import Placeslist from "./pages/Places";
import { Analytics } from "@vercel/analytics/react";
import SpotPage from "./pages/Spot";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      <Analytics />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="" element={<HomeLayout />}>
            <Route index element={<Homepage />} />
            <Route path="/spots" element={<Placeslist />} />
            <Route path="/spot/:slug" element={<SpotPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
