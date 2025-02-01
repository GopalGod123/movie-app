import { useState } from "react";
import MovieCard from "./componenets/MovieCard";
import "../src/css/App.css";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import Favorite from "./pages/Favorite";
import Navbar from "./componenets/Navbar";
import { MovieProvider } from "./Context/MovieContext";

function App() {
  const movieNumber = 1;

  return (
    <MovieProvider>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorite />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;
