
import React from "react";

function ScribbleHAB() {
  return (
    <div className="project-details">
        <a href="/" className="back-btn">
        ← Back to Portfolio
        </a>
      <h1>Scribble HAB</h1>

      <p>
        Scribble HAB is a handmade gifts e-commerce website
        designed to showcase creative and personalized gifts.
        Customers can explore handmade products such as jewelry,
        bouquets, and photo gifts.
      </p>

      <h2>Project Screenshots</h2>

      <div className="screenshot-gallery">
        <img src="/scribblehab-images/home.png" alt="Scribble HAB Homepage" />
        <img src="/scribblehab-images/products.png" alt="Handmade Products" />
        <img src="/scribblehab-images/product-details.png" alt="Product Details" />
        <img src="/scribblehab-images/contact.png" alt="Contact and Reviews" />
      </div>

      
      <div className="project-video">
        <h2>Project Demo</h2>

        <iframe
          width="100%"
          height="450"
          src="https://www.youtube.com/embed/rfZHVOqe4rs"
          title="Scribble HAB Project Demo"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>

      <h2>Technologies Used</h2>
      <p>Java | Spring Boot | MySQL | HTML | CSS | JavaScript</p>

      <a
        href="https://github.com/akharini26-eng/Scribble-HAB"
        target="_blank"
        rel="noopener noreferrer"
        className="github-btn"
      >
        View GitHub Repository ↗
      </a>
    </div>
  );
}

export default ScribbleHAB;
