import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../App.css";

export default function Questions() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [questions, setQuestions] = useState([]);
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [includeAnswers, setIncludeAnswers] = useState(false);

  useEffect(() => {
    if (state && state.questions?.length > 0) {
      setQuestions(state.questions);
      setTopic(state.topic);
      setDifficulty(state.difficulty);
      setIncludeAnswers(state.includeAnswers);

      // Save to localStorage for refresh
      localStorage.setItem("questions", JSON.stringify(state.questions));
      localStorage.setItem("topic", state.topic);
      localStorage.setItem("difficulty", state.difficulty);
      localStorage.setItem("includeAnswers", state.includeAnswers);
    } else {
      // Load from localStorage if state is undefined (page refresh)
      const savedQuestions = JSON.parse(localStorage.getItem("questions") || "[]");
      if (savedQuestions.length > 0) {
        setQuestions(savedQuestions);
        setTopic(localStorage.getItem("topic") || "");
        setDifficulty(localStorage.getItem("difficulty") || "");
        setIncludeAnswers(localStorage.getItem("includeAnswers") === "true");
      }
    }
  }, [state]);

  const handleCopy = () => {
    const text = questions
      .map((q, i) => `${i + 1}. ${q.q}${includeAnswers && q.a ? `\nAnswer: ${q.a}` : ""}\n\n`)
      .join("");
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  const handleDownload = () => {
    const text = questions
      .map((q, i) => `${i + 1}. ${q.q}${includeAnswers && q.a ? `\nAnswer: ${q.a}` : ""}\n\n`)
      .join("");
    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${topic || "Interview_Questions"}.txt`;
    link.click();
  };

  if (!questions.length) {
    return (
      <div className="app-container">
        <p>No questions found. Please generate again.</p>
        <button onClick={() => navigate("/")}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="app-container">
      <h1 className="app-title">📋 Generated Questions</h1>
      <h3>
        {topic} – {difficulty} Level ({questions.length} Questions)
      </h3>

      <ol className="question-list">
        {questions.map((q, i) => (
          <li key={i}>
            <p className="question">{q.q}</p>
            {includeAnswers && q.a && (
              <p className="answer">
                <strong>Answer:</strong> {q.a}
              </p>
            )}
          </li>
        ))}
      </ol>

      <div className="button-group">
        <button onClick={handleCopy}>Copy All</button>
        <button onClick={handleDownload}>Download as TXT</button>
        <button onClick={() => navigate("/")}>Generate Again</button>
      </div>
    </div>
  );
}
