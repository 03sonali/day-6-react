import React from "react";
import '../CSS/about.css';
import img1 from "../img/img1.jpg";

function About() {
  const cards = Array.from({ length: 10 });
  return (
    <div>
      <div className="card-3d">
        {cards.map((_, index) => (
          <div key={index}>
            <img
              src={img1}
              alt="card"
              style={{
                width: "60px",
                height: "40px",
                display: "block",
                margin: "0 auto",
              }}
            />
            <h3
              style={{
                fontSize: "12px",
                textAlign: "center",
                margin: "5px 0 2px",
              }}
            >
              Card {index + 1}
            </h3>
            <p style={{ fontSize: "10px", textAlign: "center", margin: "2px" }}>
              Description
            </p>
            <button
              style={{
                display: "block",
                margin: "5px auto",
                fontSize: "10px",
                padding: "2px 5px",
              }}
            >
              Click Me
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
