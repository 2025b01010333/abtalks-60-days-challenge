import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import computerImage from "../assets/computer.jpeg";

function Landing() {
  return (
    <div className="landing-page">
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            ✦ <span>60 DAY CODING CHALLENGE</span>
          </div>

          <h1>
            60 days.
            <br />
            Build every day.
            <br />
            <span>Make your progress visible.</span>
          </h1>

          <p>
            Pick a track, take on a daily coding challenge, and build a public
            learning streak with proof of the work you do.
          </p>

          <div className="hero-buttons">
            <Link to="/dashboard" className="primary-btn">
              Start the challenge
              <span>→</span>
            </Link>

            <Link to="/day/12" className="secondary-btn">
              Preview a challenge day
            </Link>
          </div>

          <div className="hero-note">
            <span>✓</span>
            No pressure. Just show up and build.
          </div>
        </div>

        {/* HERO IMAGE */}
        <div className="hero-visual">
          <div className="glow glow-one"></div>
          <div className="glow glow-two"></div>

          <div className="image-card">
            <img src={computerImage} alt="Developer coding at a computer" />

            <div className="image-overlay"></div>

            {/* Floating streak card */}
            <div className="floating-card streak-card">
              <div className="floating-icon fire">🔥</div>

              <div>
                <strong>11 day streak</strong>
                <span>Keep showing up</span>
              </div>
            </div>

            {/* Floating GitHub card */}
            <div className="floating-card github-card">
              <div className="floating-icon check">✓</div>

              <div>
                <strong>GitHub connected</strong>
                <span>Proof of work</span>
              </div>
            </div>

            {/* Floating LinkedIn card */}
            <div className="floating-card linkedin-card">
              <div className="floating-icon share">↗</div>

              <div>
                <strong>Progress shared</strong>
                <span>Build in public</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MOMENTUM ================= */}
      <section className="momentum">
        <div className="section-label">MOMENTUM YOU CAN MEASURE</div>

        <div className="momentum-grid">
          <div className="momentum-item">
            <strong>18,200+</strong>
            <span>Students Joined</span>
          </div>

          <div className="momentum-item">
            <strong>2.3M+</strong>
            <span>Lines of Code Written</span>
          </div>

          <div className="momentum-item">
            <strong>94%</strong>
            <span>Completed 30+ Days</span>
          </div>

          <div className="momentum-item">
            <strong>4.9★</strong>
            <span>Student Rating</span>
          </div>
        </div>
      </section>

      {/* ================= WHY ABTALKS ================= */}
      <section className="why-section">
        <div className="section-heading">
          <div className="eyebrow">WHY ABTALKS</div>

          <h2>
            Everything you need
            <br />
            <span>to stay consistent.</span>
          </h2>

          <p>
            Four systems working together so you never lose momentum and every
            day of learning turns into visible progress.
          </p>
        </div>

        <div className="feature-grid">
          {/* AI */}
          <div className="feature-card">
            <div className="feature-icon">🤖</div>

            <h3>AI Learning Companion</h3>

            <p>
              Get a hint when you're stuck—without being given the answer. Learn
              how to solve problems instead of simply copying solutions.
            </p>

            <div className="feature-tag">LEARN • DON'T COPY</div>
          </div>

          {/* DAILY CODING */}
          <div className="feature-card">
            <div className="feature-icon">🔥</div>

            <h3>Daily Coding</h3>

            <p>
              Build something meaningful every day for 60 days. Small,
              consistent actions turn into real skills.
            </p>

            <div className="feature-tag">60 DAYS • ONE JOURNEY</div>
          </div>

          {/* GITHUB */}
          <div className="feature-card">
            <div className="feature-icon">💻</div>

            <h3>GitHub Portfolio</h3>

            <p>
              Turn your daily work into visible proof of consistency through
              repositories, commits and completed challenges.
            </p>

            <div className="feature-tag">BUILD • COMMIT • PROVE</div>
          </div>

          {/* LINKEDIN */}
          <div className="feature-card">
            <div className="feature-icon">💼</div>

            <h3>LinkedIn Visibility</h3>

            <p>
              Share your progress and make your learning journey visible to
              recruiters, peers and the developer community.
            </p>

            <div className="feature-tag">BUILD IN PUBLIC</div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="how-section">
        <div className="section-heading center">
          <div className="eyebrow">HOW IT WORKS</div>

          <h2>
            One day at a time.
            <br />
            <span>One stronger developer.</span>
          </h2>

          <p>
            ABTalks turns a 60-day goal into simple daily actions that you can
            actually complete.
          </p>
        </div>

        <div className="steps">
          <div className="step">
            <div className="step-number">01</div>

            <div className="step-icon">🎯</div>

            <h3>Choose your track</h3>

            <p>Select a learning path that matches what you want to build.</p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">02</div>

            <div className="step-icon">⚡</div>

            <h3>Take today's challenge</h3>

            <p>Complete one practical coding task designed for your level.</p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">03</div>

            <div className="step-icon">🚀</div>

            <h3>Build & submit</h3>

            <p>Push your work to GitHub and share your progress.</p>
          </div>

          <div className="step-line"></div>

          <div className="step">
            <div className="step-number">04</div>

            <div className="step-icon">🔥</div>

            <h3>Keep your streak</h3>

            <p>Come back tomorrow and keep your 60-day journey moving.</p>
          </div>
        </div>
      </section>

      {/* ================= ROADMAP ================= */}
      <section className="roadmap-section">
        <div className="section-heading center">
          <div className="eyebrow">YOUR 60-DAY ROADMAP</div>

          <h2>
            Progress that
            <br />
            <span>you can see.</span>
          </h2>
        </div>

        <div className="roadmap">
          <div className="roadmap-card active">
            <span>DAYS 01 — 15</span>

            <h3>Start</h3>

            <p>Build the habit and learn the fundamentals.</p>

            <div className="roadmap-status">COMPLETED</div>
          </div>

          <div className="roadmap-card active">
            <span>DAYS 16 — 30</span>

            <h3>Build</h3>

            <p>Take on bigger challenges and strengthen your skills.</p>

            <div className="roadmap-status current">CURRENT PHASE</div>
          </div>

          <div className="roadmap-card">
            <span>DAYS 31 — 45</span>

            <h3>Ship</h3>

            <p>Turn your skills into meaningful projects.</p>

            <div className="roadmap-status">UPCOMING</div>
          </div>

          <div className="roadmap-card">
            <span>DAYS 46 — 60</span>

            <h3>Show</h3>

            <p>Build your portfolio and make your progress visible.</p>

            <div className="roadmap-status">UPCOMING</div>
          </div>
        </div>
      </section>

      {/* ================= AI LEARNING COMPANION ================= */}
      <section className="ai-section">
        <div className="ai-card">
          <div className="ai-content">
            <div className="eyebrow">LEARN WITHOUT COPYING</div>

            <h2>
              Meet your
              <br />
              <span>AI Learning Companion.</span>
            </h2>

            <p>
              Stuck on today's challenge? Get a small hint or a direction to
              think about—without simply receiving the final answer.
            </p>

            <div className="ai-points">
              <div>✓ Hints when you're stuck</div>
              <div>✓ Explanations that build understanding</div>
              <div>✓ No copy-paste solutions</div>
            </div>
          </div>

          <div className="ai-demo">
            <div className="chat-window">
              <div className="chat-header">
                <div className="ai-dot"></div>
                AI Learning Companion
              </div>

              <div className="chat-message user">
                I'm stuck on today's challenge. Where should I start?
              </div>

              <div className="chat-message ai">
                Think about the problem in smaller pieces first. What input do
                you have, and what should the output look like?
              </div>

              <div className="chat-message user">
                So I should first figure out the data structure?
              </div>

              <div className="chat-message ai">
                Exactly. Start by identifying what information you need to store
                and how you'll access it.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="final-cta">
        <div className="cta-glow"></div>

        <div className="eyebrow">YOUR JOURNEY STARTS HERE</div>

        <h2>
          Day 1 starts when
          <br />
          <span>you decide to build.</span>
        </h2>

        <p>
          Don't wait for the perfect project. Start with today's challenge and
          build from there.
        </p>

        <Link to="/dashboard" className="primary-btn">
          Start building
          <span>→</span>
        </Link>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="footer-logo">
          <div className="logo-mark">AB</div>
          ABTalks
        </div>

        <div className="copyright">© 2026 ABTalks. Build every day.</div>
      </footer>
    </div>
  );
}

export default Landing;
