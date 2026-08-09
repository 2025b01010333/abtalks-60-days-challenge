import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import computerImage from "../assets/computer.jpeg";

function Landing() {
  const navigate = useNavigate();

  const [showHint, setShowHint] = useState(false);
  const [showRoadmap, setShowRoadmap] = useState(false);
  const [showWalkAway, setShowWalkAway] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const startDay1 = () => {
    navigate("/dashboard");
  };

  const handleHint = () => {
    setShowHint(true);
    setShowRoadmap(false);
  };

  const handleRoadmap = () => {
    setShowRoadmap(!showRoadmap);
    setShowHint(false);
  };

  const handleHowItWorks = () => {
    setShowWalkAway(!showWalkAway);
  };

  return (
    <div className="landing-page">
      {/* ================= NAVBAR ================= */}
      <header className="landing-navbar">
        <div className="nav-logo">
          <div className="logo-icon">&lt;/&gt;</div>
          <span>ABTalks</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="nav-links">
          <a href="#mentor">AI Mentor</a>
          <a href="#students">Students</a>
          <a href="#why-abtalks">Why ABTalks</a>
        </nav>

        {/* Desktop Start Button */}
        <button className="nav-start-btn" onClick={startDay1}>
          Start Day 1
        </button>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="mobile-nav-menu">
            <a href="#mentor" onClick={() => setMenuOpen(false)}>
              AI Mentor
            </a>

            <a href="#students" onClick={() => setMenuOpen(false)}>
              Students
            </a>

            <a href="#why-abtalks" onClick={() => setMenuOpen(false)}>
              Why ABTalks
            </a>

            <button
              onClick={() => {
                setMenuOpen(false);
                startDay1();
              }}
            >
              Start Day 1 →
            </button>
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}
      <main>
        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-badge">
              <span>✦</span>
              Built for consistent learners
            </div>

            <h1>
              Learn to code.
              <br />
              <span>Build every day.</span>
            </h1>

            <p className="hero-description">
              ABTalks turns coding into a daily habit with focused challenges,
              an AI mentor, and progress you can actually see.
            </p>

            <div className="hero-buttons">
              <button className="primary-btn" onClick={startDay1}>
                🚀 Start Day 1<span>→</span>
              </button>

              <button className="secondary-btn" onClick={handleHowItWorks}>
                How it works
              </button>
            </div>

            <div className="hero-note">
              Free for the first cohort · 18,000+ students building
            </div>
          </div>

          <div className="hero-visual">
            <div className="image-glow"></div>

            <div className="hero-image-card">
              <img src={computerImage} alt="Student coding with AI mentor" />

              <div className="mentor-online-pill">
                <span className="robot-small">🤖</span>
                AI mentor online
                <span className="online-dot"></span>
              </div>

              <div className="streak-pill">
                🔥 <strong>11-day streak</strong>
                <small>Keep showing up</small>
              </div>
            </div>
          </div>
        </section>

        {/* ================= WHAT YOU WALK AWAY WITH ================= */}
        {showWalkAway && (
          <section className="walk-away-section">
            <div className="section-eyebrow">HOW IT WORKS</div>

            <h2>What you walk away with</h2>

            <p className="section-intro">
              ABTalks is designed to help you stop overthinking and start
              building consistently.
            </p>

            <div className="walk-away-grid">
              <div className="walk-card">
                <div className="walk-icon">🎯</div>
                <h3>Daily direction</h3>
                <p>
                  One focused coding challenge at a time, so you always know
                  what to work on next.
                </p>
              </div>

              <div className="walk-card">
                <div className="walk-icon">🤖</div>
                <h3>AI guidance</h3>
                <p>
                  Get hints when you're stuck without simply being handed the
                  answer.
                </p>
              </div>

              <div className="walk-card">
                <div className="walk-icon">🔥</div>
                <h3>Real consistency</h3>
                <p>
                  Build a habit through streaks, XP and small wins that add up
                  every day.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ================= AI MENTOR ================= */}
        <section className="mentor-section" id="mentor">
          <div className="section-eyebrow">AI MENTOR</div>

          <h2>Meet Your AI Mentor</h2>

          <p className="section-intro">
            Stuck on a challenge? Get guidance without getting the answer.
          </p>

          <div className="mentor-card">
            <div className="mentor-header">
              <div className="mentor-avatar">🤖</div>

              <div className="mentor-info">
                <h3>ABTalks Mentor</h3>

                <div className="mentor-status">
                  <span></span>
                  Online now
                </div>
              </div>

              <div className="mentor-menu">•••</div>
            </div>

            <div className="mentor-message">
              Today's challenge should take about 45 minutes. If you get stuck,
              I'll guide you with a hint without giving away the solution.
            </div>

            <div className="mentor-actions">
              <button className="mentor-hint-btn" onClick={handleHint}>
                💡 Get a Hint
              </button>

              <button className="mentor-roadmap-btn" onClick={handleRoadmap}>
                View Roadmap
              </button>
            </div>

            {/* HINT */}
            {showHint && (
              <div className="mentor-response hint-response">
                <div className="response-title">💡 Here's a hint</div>

                <p>
                  Start by breaking the problem into smaller parts. Think about
                  what the input is giving you and what your expected output
                  should look like.
                </p>

                <span className="response-note">
                  Try thinking before looking for the solution.
                </span>
              </div>
            )}

            {/* ROADMAP */}
            {showRoadmap && (
              <div className="mentor-response roadmap-response">
                <div className="response-title">🗺️ Your 60-Day Roadmap</div>

                <div className="roadmap-list">
                  <div className="roadmap-item">
                    <span>01</span>
                    <div>
                      <strong>Build the habit</strong>
                      <small>Days 1–10 · Show up every day</small>
                    </div>
                  </div>

                  <div className="roadmap-item">
                    <span>02</span>
                    <div>
                      <strong>Strengthen your skills</strong>
                      <small>Days 11–30 · Solve real challenges</small>
                    </div>
                  </div>

                  <div className="roadmap-item">
                    <span>03</span>
                    <div>
                      <strong>Build projects</strong>
                      <small>Days 31–45 · Turn knowledge into projects</small>
                    </div>
                  </div>

                  <div className="roadmap-item">
                    <span>04</span>
                    <div>
                      <strong>Become consistent</strong>
                      <small>Days 46–60 · Build your portfolio</small>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ================= LATE NIGHT LEARNERS ================= */}
        <section className="student-life-section" id="why-abtalks">
          <div className="life-content">
            <div className="section-eyebrow">
              🌙 BUILT FOR REAL STUDENT LIFE
            </div>

            <h2>
              Built for
              <br />
              <span>Late-Night Learners</span>
            </h2>

            <p>
              College finished. It's 11 PM. You have 45 minutes. ABTalks keeps
              the experience focused, calm and distraction-free so you can still
              make progress.
            </p>
          </div>

          <div className="life-stats">
            <div className="life-stat-card">
              <strong>45 min</strong>
              <span>Today's Focus</span>
            </div>

            <div className="life-stat-card">
              <strong>+80 XP</strong>
              <span>Today's Reward</span>
            </div>

            <div className="life-stat-card">
              <strong>🔥 +1</strong>
              <span>Streak</span>
            </div>
          </div>
        </section>

        {/* ================= STUDENT REVIEWS ================= */}
        <section className="students-section" id="students">
          <div className="section-eyebrow">STUDENT STORIES</div>

          <h2>Built by students like you</h2>

          <p className="section-intro">
            Small daily actions. Real progress. These are illustrative examples
            of the students ABTalks is built for.
          </p>

          <div className="reviews-grid">
            <div className="review-card">
              <div className="review-top">
                <div className="student-avatar">AS</div>

                <div>
                  <h3>Aarav Sharma</h3>
                  <span>IT Delhi • Final Year CSE</span>
                </div>
              </div>

              <p>
                "The daily challenges helped me stop overthinking and actually
                start building."
              </p>

              <div className="stars">★★★★★</div>
            </div>

            <div className="review-card">
              <div className="review-top">
                <div className="student-avatar">RK</div>

                <div>
                  <h3>Riya Kapoor</h3>
                  <span>NSUT • 3rd Year CSE</span>
                </div>
              </div>

              <p>
                "Having a small challenge every day made coding feel much easier
                to stay consistent with."
              </p>

              <div className="stars">★★★★★</div>
            </div>

            <div className="review-card">
              <div className="review-top">
                <div className="student-avatar">VM</div>

                <div>
                  <h3>Vedant Mehta</h3>
                  <span>B.Tech CSE • 2nd Year</span>
                </div>
              </div>

              <p>
                "The mentor gives just enough guidance to help me solve things
                myself instead of copying solutions."
              </p>

              <div className="stars">★★★★★</div>
            </div>
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}
        <section className="final-cta">
          <div className="cta-icon">🔥</div>

          <h2>Ready to start building?</h2>

          <p>One challenge. One day. One step forward.</p>

          <button className="primary-btn" onClick={startDay1}>
            Start Day 1<span>→</span>
          </button>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="landing-footer">
        <div className="footer-logo">
          <div className="logo-icon">&lt;/&gt;</div>
          <strong>ABTalks</strong>
        </div>

        <p>Learn. Build. Repeat.</p>

        <span>© 2026 ABTalks</span>
      </footer>
    </div>
  );
}

export default Landing;
