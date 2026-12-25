
import React from "react";

function TaskFlow() {
  return (
    <div className="project-details">
        <a href="/" className="back-btn">
        ← Back to Portfolio
        </a>
      <h1>TaskFlow</h1>

      <p>
        TaskFlow is a task management application that helps
        users organize daily activities, manage tasks, track
        progress, and monitor completed work.
      </p>

      <h2>Project Screenshots</h2>

      <div className="screenshot-gallery">
        <img src="/taskflow-images/dashboard.png" alt="TaskFlow Dashboard" />

        <img src="/taskflow-images/add-task.png" alt="Add Task" />

        <img src="/taskflow-images/my-tasks.png" alt="My Tasks" />

        <img src="/taskflow-images/completed.png" alt="Completed Tasks" />
      </div>

      
      <div className="project-video">
        <h2>Project Demo</h2>

        <iframe
          width="100%"
          height="450"
          src="https://www.youtube.com/embed/iOTOcubuiT0"
          title="TaskFlow Project Demo"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>


      <h2>Technologies Used</h2>

      <p>Java | Spring Boot | MySQL | HTML | CSS | JavaScript</p>

      <a
        href="https://github.com/akharini26-eng/TaskFlow"
        target="_blank"
        rel="noopener noreferrer"
        className="github-btn"
      >
        View GitHub Repository ↗
      </a>
    </div>
  );
}

export default TaskFlow;
