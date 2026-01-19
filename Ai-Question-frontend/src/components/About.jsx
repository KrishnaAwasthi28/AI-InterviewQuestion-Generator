import React from "react";
import "../App.css";

export default function About() {
  return (
    <div className="app-container">
      <h1 className="app-title">🤖 About AI Interview Question Generator</h1>

      <p className="about-text">
        This web app helps you generate interview questions for any topic, technology, or job role using AI.
        You can select the number of questions, difficulty level, and whether to include answers.
      </p>

      <h3>Features:</h3>
      <ul className="about-list">
        <li>Generate multiple interview questions for a specific topic or technology.</li>
        <li>Choose difficulty level: Easy, Medium, or Hard.</li>
        <li>Optionally include clear, short answers for each question.</li>
        <li>Copy questions to clipboard or download as a TXT file.</li>
        <li>Store questions locally to preserve them on page refresh.</li>
      </ul>

      <h3>How it works:</h3>
      <p className="about-text">
        The app sends your selections to the backend, which uses an AI model to generate questions.
        The AI returns a structured list of questions (and answers if selected), which you can view, copy, or download.
      </p>

      <h3>Why use this app?</h3>
      <p className="about-text">
        It’s a quick, convenient way to prepare for interviews, practice different topics, and test your knowledge.
        It’s simple, consistent, and designed to save you time while improving your preparation.
      </p>
    </div>
  );
}
