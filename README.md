<h1 align="center">🤖 AI Interview Question Generator</h1>

<p align="center">
  An AI-powered backend application that dynamically generates interview questions 
  based on role, experience level, and technology stack.
</p>

<hr/>

<h2>📌 Project Overview</h2>
<p>
  The <b>AI Interview Question Generator</b> is a backend-focused project developed as part of a 
  <b>30 Days / 30 Projects Challenge</b>.  
  It leverages Artificial Intelligence to help candidates and interviewers generate 
  high-quality, role-specific interview questions in real time.
</p>

<p>
  This project demonstrates practical usage of:
</p>
<ul>
  <li>AI API integration</li>
  <li>RESTful backend development</li>
  <li>Environment variable management</li>
  <li>Clean and scalable project structure</li>
</ul>

<hr/>

<h2>✨ Features</h2>
<ul>
  <li>🔹 Generate interview questions using AI</li>
  <li>🔹 Supports multiple roles (SDE, Backend, Frontend, etc.)</li>
  <li>🔹 Experience-based difficulty levels (Beginner / Intermediate / Advanced)</li>
  <li>🔹 Technology-specific questions (Java, Spring Boot, React, etc.)</li>
  <li>🔹 Secure API key handling using environment variables</li>
  <li>🔹 REST API with clean JSON responses</li>
</ul>

<hr/>

<h2>🛠️ Tech Stack</h2>
<ul>
  <li><b>Backend:</b> Java / Spring Boot</li>
  <li><b>AI Integration:</b> AI API (via environment variables)</li>
  <li><b>Build Tool:</b> Maven</li>
  <li><b>Version Control:</b> Git & GitHub</li>
</ul>

<hr/>

<h2>📂 Project Structure</h2>
<pre>
AI-Question-Generator/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── controller/
│   │   │   └── service/
│   │   │   └── config/
│   │   └── resources/
│   │       └── application.properties
│
├── .gitignore
├── pom.xml
└── README.md
</pre>

<hr/>

<h2>🔐 Environment Variables</h2>
<p>
  This project uses environment variables to securely store API keys.
  <b>.env files are NOT committed</b> to the repository.
</p>

<p><b>Example:</b></p>
<pre>
API_KEY=your_api_key_here
</pre>

<p>
  Accessed in the application using:
</p>
<pre>
System.getenv("API_KEY");
</pre>

<hr/>

<h2>🚀 How to Run Locally</h2>
<ol>
  <li>Clone the repository</li>
  <pre>git clone https://github.com/your-username/your-repo-name.git</pre>

  <li>Navigate to the project directory</li>
  <pre>cd your-repo-name</pre>

  <li>Set environment variables</li>
  <p>(Windows)</p>
  <pre>setx API_KEY "your_api_key_here"</pre>

  <li>Run the application</li>
  <pre>mvn spring-boot:run</pre>
</ol>

<hr/>

<h2>📡 API Usage</h2>
<p><b>Sample Request Parameters:</b></p>
<ul>
  <li>Role</li>
  <li>Experience Level</li>
  <li>Technology Stack</li>
</ul>

<p><b>Sample Response:</b></p>
<pre>
{
  "role": "Backend Developer",
  "experience": "Intermediate",
  "technology": "Java",
  "questions": [
    "Explain JVM architecture.",
    "What is dependency injection?",
    "How does Spring Boot differ from Spring?"
  ]
}
</pre>

<hr/>

<h2>🎯 Learning Outcomes</h2>
<ul>
  <li>Hands-on experience with AI API integration</li>
  <li>Understanding secure credential management</li>
  <li>Designing clean REST APIs</li>
  <li>Building resume-ready backend projects</li>
</ul>

<hr/>

<h2>📌 Future Enhancements</h2>
<ul>
  <li>Frontend UI integration</li>
  <li>User authentication</li>
  <li>Question difficulty tuning</li>
  <li>Downloadable interview question sets</li>
</ul>

<hr/>

<h2>👨‍💻 Author</h2>
<p>
  <b>Krishna Awasthi</b><br/>
  Software Engineer Student | Backend & Java Developer
</p>

<p>
  📌 Built as part of <b>30 Days / 30 Projects Challenge</b>
</p>

<hr/>

<p align="center">
  ⭐ If you found this project helpful, consider giving it a star!
</p>
