
import React from "react";

function AIResumeAnalyzer() {
  return (
    <div className="project-details">
        <a href="/" className="back-btn">
        ← Back to Portfolio
        </a>
      <h1>AI Resume Analyzer</h1>

      <p>
        AI Resume Analyzer is a web application that evaluates
        resumes, identifies skills, calculates resume scores,
        compares resumes with job descriptions, and provides
        personalized improvement suggestions.
      </p>

      <h2>Project Screenshots</h2>

      <div className="screenshot-gallery">
        <img src="/airesume-images/dashboard.png" alt="AI Resume Dashboard" />
        <img src="/airesume-images/upload-resume.png" alt="Resume Upload" />
        <img src="/airesume-images/analysis-result.png" alt="Analysis Results" />
        <img src="/airesume-images/comparison.png" alt="Resume Comparison" />
      </div>

      <h2>Project Demo</h2>

      <div className="project-video">
        <video controls preload="metadata">
          <source
            src="/airesume-videos/airesume-demo.mp4"
            type="video/mp4"
          />
          Your browser does not support video playback.
        </video>
      </div>

      <h2>Technologies Used</h2>
      <p>Java | Spring Boot | MySQL | Thymeleaf | HTML | CSS | JavaScript</p>

      <a
        href="https://github.com/akharini26-eng/AI-Resume-Analyzer"
        target="_blank"
        rel="noopener noreferrer"
        className="github-btn"
      >
        View GitHub Repository ↗
      </a>
    </div>
    
  );
}

export default AIResumeAnalyzer;
