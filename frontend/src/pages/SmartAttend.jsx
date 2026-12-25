
import React from "react";

function SmartAttend() {
  return (
    <div className="project-details">
        <a href="/" className="back-btn">
        ← Back to Portfolio
        </a>
      <h1>SmartAttend</h1>
      <p>
        A Smart Attendance System using face recognition
        to automate student attendance tracking.
      </p>

      <h2>Project Screenshots</h2>

      <div className="screenshot-gallery">
        <img src="/smartattend-images/login.png" alt="SmartAttend Login" />
        <img src="/smartattend-images/dashboard.png" alt="SmartAttend Dashboard" />
        <img src="/smartattend-images/face-recognition.png" alt="Face Recognition" />
        <img src="/smartattend-images/attendance-records.png" alt="Attendance Records" />
      </div>

            
      <div className="project-video">
        <h2>Project Demo</h2>

        <iframe
          width="100%"
          height="450"
          src="https://www.youtube.com/embed/fCJK3qQZt3Y"
          title="SmartAttend Project Demo"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>


      <h2>Technologies Used</h2>
      <p>Python | OpenCV | Flask | SQLite | HTML | CSS</p>

      <a
        href="https://github.com/akharini26-eng/SmartAttend"
        target="_blank"
        rel="noopener noreferrer"
      >
        View GitHub Repository
      </a>
    </div>
  );
}

export default SmartAttend;
