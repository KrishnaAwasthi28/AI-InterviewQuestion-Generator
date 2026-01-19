import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [count, setCount] = useState(5);
  const [jobRole, setJobRole] = useState("");
  const [includeAnswers, setIncludeAnswers] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, jobRole, difficulty, count, includeAnswers }),
      });

      if (!response.ok) throw new Error("Failed to fetch questions from backend");

      const data = await response.json(); // data is now an array of { q, a }

      navigate("/questions", {
        state: { questions: data, topic, difficulty, includeAnswers },
      });
    } catch (error) {
      console.error(error);
      alert("Error generating questions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">🤖 AI Interview Question Generator</h1>

      <form className="form-container" onSubmit={handleGenerate}>
        <label>Topic / Technology</label>
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value={""}>Select</option>
          <option>Java</option>
          <option>React</option>
          <option>SQL</option>
          <option>Data Structures</option>
          <option>Python</option>
        </select>

        <label>Job Role (optional)</label>
        <input
          type="text"
          placeholder="e.g., Backend Developer"
          value={jobRole}
          onChange={(e) => setJobRole(e.target.value)}
        />

        <label>Difficulty Level</label>
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        <label>Number of Questions</label>
        <input
          type="number"
          value={count}
          onChange={(e) => setCount(e.target.value)}
          min="1"
          max="20"
        />

        <div className="checkbox-container">
          <input
            type="checkbox"
            checked={includeAnswers}
            onChange={(e) => setIncludeAnswers(e.target.checked)}
          />
          <span>Include Answers</span>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Generating..." : "Generate Questions"}
        </button>
      </form>
    </div>
  );
}
