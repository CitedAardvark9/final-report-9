import { useState } from "react";
import "./About.css";

function About() {
  // Email toggle state
  const [isEmailVisible, setIsEmailVisible] = useState(false);

  // Fake store open/closed state
  const isOpen = Math.random() > 0.5;

  // Funny UK places
  const funnyPlaces = [
    "Barton in the Beans",
    "Upper Slaughter",
    "Great Snoring",
    "Loose Bottom",
    "Stow-on-the-Wold",
    "Wigglesworth",
    "Nether Wallop",
  ];

  // Pick one randomly
  const randomPlace =
    funnyPlaces[Math.floor(Math.random() * funnyPlaces.length)];

  function toggleEmail() {
    console.log("Toggling email visibility");
    setIsEmailVisible(!isEmailVisible);
  }

  return (
    <div className="text-center about-container">
      <h1>About Page</h1>

      {/* Fake open/closed using ternary */}
      <p className="store-status">
        Status:{" "}
        {isOpen ? (
          <span className="open">🟢 We’re open!</span>
        ) : (
          <span className="closed">🔴 Closed for tea break</span>
        )}
      </p>

      {/* Random funny UK place using ternary */}
      <p>
        Our headquarters is proudly located in{" "}
        <strong>{randomPlace}</strong>, UK.
      </p>

      {/* Conditional image based on isOpen */}
      <img
        className="about-img"
        width={400}
        src={
          isOpen
            ? "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1000&auto=format&fit=crop"
            : "https://images.unsplash.com/photo-1606112219348-204d7d8b94ee?q=80&w=1000&auto=format&fit=crop"
        }
        alt="Store banner"
      />

      <hr />

      {/* Email visibility ternary */}
      <h2>Contact Info</h2>
      {isEmailVisible ? (
        <p>lmiranda@sdgku.edu</p>
      ) : (
        <p>Click the button to see my email address.</p>
      )}

      <button className="btn btn-dark" onClick={toggleEmail}>
        {isEmailVisible ? "Hide my email!" : "Show my email!"}
      </button>
    </div>
  );
}

export default About;
