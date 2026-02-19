import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomeLayout from "./components/Layout";
import Homepage from "./pages/Homepage";
import Placeslist from "./pages/Places";
import { Analytics } from "@vercel/analytics/next";

function App() {
  return (
    <>
      <Analytics />
      <BrowserRouter>
        <Routes>
          <Route path="" element={<HomeLayout />}>
            <Route index element={<Homepage />} />
            <Route path="/spots" element={<Placeslist />} />
            <Route path="/spot/:id" element={<Placeslist />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
