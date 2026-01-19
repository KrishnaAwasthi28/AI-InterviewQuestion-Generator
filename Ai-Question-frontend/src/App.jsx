import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Questions from "./components/Questions";
import "./App.css";
import Navbar from "./components/Navbar";
import About from "./components/About";

export default function App() {
  return (
    <>
    <Router>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/questions" element={<Questions />} />
        <Route path="/about" element={<About/>}></Route>
      </Routes>
    </Router>
    </>
  );
}
