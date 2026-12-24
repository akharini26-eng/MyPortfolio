
import React from "react";

function LearnHub() {
  return (
    <div className="project-details">
        <a href="/" className="back-btn">
        ← Back to Portfolio
        </a>
      <h1>LearnHub</h1>

      <p>
        LearnHub is a Learning Management System that allows
        students to explore courses, enroll in learning
        programs, access lessons, complete quizzes, and earn
        certificates.
      </p>

      <h2>Project Screenshots</h2>

      <div className="screenshot-gallery">
        <img src="/learnhub-images/dashboard.png" alt="LearnHub Dashboard" />
        <img src="/learnhub-images/courses.png" alt="Available Courses" />
        <img src="/learnhub-images/lessons.png" alt="Course Lessons" />
        <img src="/learnhub-images/certificate.png" alt="Certificate" />
      </div>

      <h2>Project Demo</h2>

      <div className="project-video">
        <video controls preload="metadata">
          <source
            src="/learnhub-videos/learnhub-demo.mp4"
            type="video/mp4"
          />
          Your browser does not support video playback.
        </video>
      </div>

      <h2>Technologies Used</h2>
      <p>Java | Spring Boot | Thymeleaf | MySQL | HTML | CSS</p>

      <a
        href="https://github.com/akharini26-eng/LearnHub"
        target="_blank"
        rel="noopener noreferrer"
        className="github-btn"
      >
        View GitHub Repository ↗
      </a>
    </div>
  );
}

export default LearnHub;
