import React from "react";
import "../App.css";
import computerImage from "../assets/computer.jpeg";

function Landing() {
  return (
    <div className="landing-page">
      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-mark">AB</span>
          <span>ABTalks</span>
        </div>

        <div className="nav-links">
          <a href="#why">Why ABTalks</a>
          <a href="#how">How It Works</a>
          <a href="#roadmap">Roadmap</a>
        </div>

        <button className="nav-btn">Start Challenge</button>
      </nav>

      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span>🔥</span>
            60-Day Coding Challenge
          </div>

          <h1>
            60 days.
            <br />
            <span>Build every day.</span>
            <br />
            Make your progress visible.
          </h1>

          <p>
            Stop watching tutorials. Start building. ABTalks turns 60 days of
            consistent coding into real projects, GitHub proof, and visible
            progress.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Start 60-Day Challenge
              <span>→</span>
            </button>

            <a href="#how" className="secondary-btn">
              See how it works
            </a>
          </div>

          <div className="hero-note">
            <span>✓</span>
            Build. Commit. Share. Repeat.
          </div>
        </div>

        {/* HERO VISUAL */}
        <div className="hero-visual">
          <div className="glow glow-one"></div>
          <div className="glow glow-two"></div>

          <div className="image-card">
            <img src={computerImage} alt="Student coding on a computer" />

            <div className="image-overlay"></div>

            {/* GitHub Card */}
            <div className="floating-card github-card">
              <div className="floating-icon check">✓</div>
              <div>
                <strong>GitHub commit</strong>
                <span>Today · Day 12</span>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="floating-card linkedin-card">
              <div className="floating-icon share">↗</div>
              <div>
                <strong>Proof shared</strong>
                <span>LinkedIn visibility</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRUST / MOMENTUM ================= */}
      <section className="momentum">
        <p className="section-label">YOUR PROGRESS, MADE VISIBLE</p>

        <div className="momentum-grid">
          <div className="momentum-item">
            <strong>60</strong>
            <span>Days to build</span>
          </div>

          <div className="momentum-item">
            <strong>60+</strong>
            <span>Daily challenges</span>
          </div>

          <div className="momentum-item">
            <strong>1</strong>
            <span>Growing portfolio</span>
          </div>

          <div className="momentum-item">
            <strong>∞</strong>
            <span>Learning momentum</span>
          </div>
        </div>
      </section>

      {/* ================= WHY ABTALKS ================= */}
      <section className="why-section" id="why">
        <div className="section-heading">
          <span className="eyebrow">WHY ABTALKS</span>

          <h2>
            Everything you need
            <br />
            <span>to stay consistent.</span>
          </h2>

          <p>Four systems working together so you never lose momentum.</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Learning Companion</h3>
            <p>
              Get a hint when you're stuck — without simply being given the
              answer.
            </p>
            <div className="feature-tag">Learn, don't copy</div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔥</div>
            <h3>Daily Coding</h3>
            <p>
              Build something meaningful every day for 60 days and turn
              consistency into a habit.
            </p>
            <div className="feature-tag">60 day streak</div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💻</div>
            <h3>GitHub Portfolio</h3>
            <p>
              Turn your daily work into visible proof that shows what you can
              actually build.
            </p>
            <div className="feature-tag">Real projects</div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">↗</div>
            <h3>LinkedIn Visibility</h3>
            <p>
              Share your progress and make your learning journey visible to the
              professional world.
            </p>
            <div className="feature-tag">Build in public</div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="how-section" id="how">
        <div className="section-heading center">
          <span className="eyebrow">THE DAILY LOOP</span>

          <h2>
            Build once.
            <br />
            <span>Prove it every day.</span>
          </h2>

          <p>
            A simple loop designed to make consistency easier than
            procrastination.
          </p>
        </div>

        <div className="steps">
          <div className="step">
            <div className="step-number">01</div>
            <div className="step-icon">🎯</div>
            <h3>Choose</h3>
            <p>
              Open today's challenge and understand exactly what you need to
              build.
            </p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">02</div>
            <div className="step-icon">⚡</div>
            <h3>Build</h3>
            <p>Write the code, solve the problem and create something real.</p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">03</div>
            <div className="step-icon">💻</div>
            <h3>Commit</h3>
            <p>
              Push your work to GitHub and turn today's effort into permanent
              proof.
            </p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">04</div>
            <div className="step-icon">📣</div>
            <h3>Share</h3>
            <p>Share your progress and make your journey visible.</p>
          </div>
        </div>
      </section>

      {/* ================= ROADMAP ================= */}
      <section className="roadmap-section" id="roadmap">
        <div className="section-heading">
          <span className="eyebrow">THE 60-DAY ROADMAP</span>

          <h2>
            Small steps.
            <br />
            <span>Visible progress.</span>
          </h2>

          <p>
            You don't need to become an expert overnight. You just need to show
            up today.
          </p>
        </div>

        <div className="roadmap">
          <div className="roadmap-card active">
            <span>DAY 01</span>
            <h3>Start</h3>
            <p>Set your foundation.</p>
            <div className="roadmap-status">✓ Complete</div>
          </div>

          <div className="roadmap-card">
            <span>DAY 12</span>
            <h3>Build</h3>
            <p>You're gaining momentum.</p>
            <div className="roadmap-status current">Current</div>
          </div>

          <div className="roadmap-card">
            <span>DAY 30</span>
            <h3>Momentum</h3>
            <p>Halfway to consistency.</p>
            <div className="roadmap-status">Locked</div>
          </div>

          <div className="roadmap-card">
            <span>DAY 60</span>
            <h3>Proof</h3>
            <p>Show what you built.</p>
            <div className="roadmap-status">Locked</div>
          </div>
        </div>
      </section>

      {/* ================= AI COMPANION ================= */}
      <section className="ai-section">
        <div className="ai-card">
          <div className="ai-content">
            <span className="eyebrow">WHEN YOU GET STUCK</span>

            <h2>
              Don't ask for
              <br />
              <span>the answer.</span>
            </h2>

            <p>
              Your AI Learning Companion gives you the next useful hint, asks
              the right question, and helps you think through the problem
              yourself.
            </p>

            <div className="ai-points">
              <div>✓ Understand the problem</div>
              <div>✓ Get guided hints</div>
              <div>✓ Solve it yourself</div>
            </div>
          </div>

          <div className="ai-demo">
            <div className="chat-window">
              <div className="chat-header">
                <span className="ai-dot"></span>
                AI Learning Companion
              </div>

              <div className="chat-message user">
                I'm stuck on this function.
              </div>

              <div className="chat-message ai">
                Think about what should happen when the input reaches zero. What
                condition could handle that case?
              </div>

              <div className="chat-message user">
                Oh! I need a base condition.
              </div>

              <div className="chat-message ai">
                Exactly. Now try writing it yourself. 🚀
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="final-cta">
        <div className="cta-glow"></div>

        <span className="eyebrow">YOUR NEXT 60 DAYS</span>

        <h2>
          Start building.
          <br />
          <span>Start today.</span>
        </h2>

        <p>One challenge. One commit. One day at a time.</p>

        <button className="primary-btn large">
          Start 60-Day Challenge
          <span>→</span>
        </button>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="footer-logo">
          <span className="logo-mark">AB</span>
          ABTalks
        </div>

        <p>Build every day. Make your progress visible.</p>

        <span className="copyright">© 2026 ABTalks</span>
      </footer>
    </div>
  );
}

export default Landing;
