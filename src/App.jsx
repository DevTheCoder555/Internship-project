import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import HotelDetails from "./pages/HotelDetails";
import Wishlist from "./pages/Wishlist";

import "./App.css";

function NotFound() {
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h1 style={{ fontSize: "70px" }}>404</h1>

      <h2>Page Not Found</h2>

      <p>The page you're looking for doesn't exist.</p>
    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Hotel Details */}
        <Route path="/hotel/:id" element={<HotelDetails />} />

        {/* Wishlist */}
        <Route path="/wishlist" element={<Wishlist />} />

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;