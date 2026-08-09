import { useState } from "react";
import { Link } from "react-router-dom";

function ChallengeDay() {
  const [checklist, setChecklist] = useState([
    { id: 1, text: "Read the problem", done: false },
    { id: 2, text: "Complete the code", done: false },
    { id: 3, text: "Push to GitHub", done: false },
    { id: 4, text: "Post on LinkedIn", done: false },
    { id: 5, text: "Write reflection", done: false },
  ]);

  const [proof, setProof] = useState({
    github: "",
    commit: "",
    linkedin: "",
    reflection: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const toggleChecklist = (id) => {
    setChecklist((items) =>
      items.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  };

  const handleChange = (e) => {
    setProof({
      ...proof,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setChecklist((items) => items.map((item) => ({ ...item, done: true })));
  };

  const completed = checklist.filter((item) => item.done).length;

  return (
    <div className="day-page">
      {/* ================= NAVBAR ================= */}

      <header className="day-topbar">
        <Link to="/" className="day-brand">
          <div className="day-brand-box">AB</div>
          AB<span>Talks</span>
        </Link>

        <nav className="day-top-links">
          <Link to="/dashboard">Dashboard</Link>

          <Link className="active" to="/day/12">
            Challenges
          </Link>

          <Link to="/dashboard">Progress</Link>
        </nav>

        <div className="day-profile">
          <div className="day-avatar">AS</div>

          <div>
            <div className="day-profile-name">Aarav Sharma</div>

            <div className="day-profile-role">Student</div>
          </div>
        </div>
      </header>

      {/* ================= MAIN ================= */}

      <main className="day-container">
        <Link to="/dashboard" className="day-back">
          ← Back to Dashboard
        </Link>

        {/* ================= HERO ================= */}

        <section className="day-hero">
          <div>
            <div className="day-label">DAY 12 OF 60</div>

            <h1>
              Build a Reusable <span>Card Component</span>
            </h1>

            <p className="day-hero-description">
              Create a production-quality Card component with variants, then use
              it to render a list from mock JSON.
            </p>
          </div>

          <div className="day-meta">
            <div className="meta-pill">
              <small>TIME</small>
              <strong>50 min</strong>
            </div>

            <div className="meta-pill">
              <small>LEVEL</small>
              <strong>Medium</strong>
            </div>

            <div className="meta-pill xp">
              <small>REWARD</small>
              <strong>+120 XP</strong>
            </div>
          </div>
        </section>

        {/* ================= MISSION ================= */}

        <section className="mission">
          <div className="mission-label">TODAY'S MISSION</div>

          <h2>
            Build a reusable UI system,
            <br />
            not just a single component.
          </h2>

          <p>
            Your goal is to think beyond one screen. Create a flexible Card
            component that can adapt to different types of content while keeping
            your code clean and reusable.
          </p>
        </section>

        {/* ================= CONTENT GRID ================= */}

        <div className="content-grid">
          <div className="challenge-main">
            {/* LEARNING OUTCOMES */}

            <section className="card">
              <div className="eyebrow">LEARNING OUTCOMES</div>

              <h2 className="section-title">What you'll practice</h2>

              <div className="learning-item">
                <div className="learning-number">01</div>

                <div>
                  <strong>Component composition</strong>

                  <p>Compose components using props and visual variants.</p>
                </div>
              </div>

              <div className="learning-item">
                <div className="learning-number">02</div>

                <div>
                  <strong>Structured data rendering</strong>

                  <p>Render lists safely from structured JSON data.</p>
                </div>
              </div>

              <div className="learning-item">
                <div className="learning-number">03</div>

                <div>
                  <strong>Accessible markup</strong>

                  <p>Write keyboard-friendly and accessible UI elements.</p>
                </div>
              </div>
            </section>

            {/* TASK DESCRIPTION */}

            <section className="card">
              <div className="eyebrow">TASK DESCRIPTION</div>

              <h2 className="section-title">Your challenge</h2>

              <p className="task-text">
                Build a reusable Card component that supports three different
                visual variants. Use props to control the appearance and
                content.
              </p>

              <p className="task-text">
                Then create a list page and render six mock items from
                structured JSON.
              </p>

              <div className="eyebrow" style={{ marginTop: "22px" }}>
                DELIVERABLES
              </div>

              <div className="deliverables">
                <div className="deliverable">
                  <span>✓</span>

                  <p>
                    A Card component with <strong>3 visual variants</strong>
                  </p>
                </div>

                <div className="deliverable">
                  <span>✓</span>

                  <p>
                    A list page rendering <strong>6 mock items</strong>
                  </p>
                </div>

                <div className="deliverable">
                  <span>✓</span>

                  <p>
                    A short <strong>README</strong> explaining your approach
                  </p>
                </div>
              </div>
            </section>

            {/* RESOURCES */}

            <section className="card">
              <div className="eyebrow">RESOURCES</div>

              <h2 className="section-title">Learn before you build</h2>

              <div className="resource-list">
                <a
                  href="https://react.dev/learn/thinking-in-react"
                  target="_blank"
                  rel="noreferrer"
                  className="resource"
                >
                  <div className="resource-icon">▶</div>

                  <div>
                    <strong>Component composition</strong>

                    <small>React learning resource</small>
                  </div>

                  <span className="resource-arrow">↗</span>
                </a>

                <a
                  href="https://react.dev/learn"
                  target="_blank"
                  rel="noreferrer"
                  className="resource"
                >
                  <div className="resource-icon">◎</div>

                  <div>
                    <strong>Reusable UI patterns</strong>

                    <small>Official React docs</small>
                  </div>

                  <span className="resource-arrow">↗</span>
                </a>

                <div className="resource">
                  <div className="resource-icon">◇</div>

                  <div>
                    <strong>Reference solution</strong>

                    <small>Open after you try</small>
                  </div>

                  <span className="resource-arrow">🔒</span>
                </div>
              </div>
            </section>
          </div>

          {/* ================= SIDEBAR ================= */}

          <aside className="challenge-sidebar">
            <div className="check-card">
              <div className="check-head">
                <div>
                  <div className="eyebrow">CHECKLIST</div>

                  <h3>Your progress</h3>
                </div>

                <div className="check-count">{completed}/5</div>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${completed * 20}%`,
                  }}
                />
              </div>

              {checklist.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`check-item ${item.done ? "completed" : ""}`}
                  onClick={() => toggleChecklist(item.id)}
                >
                  <span className="check-circle">{item.done ? "✓" : ""}</span>

                  <span>{item.text}</span>
                </button>
              ))}
            </div>

            <div className="xp-card">
              <div className="xp-symbol">✦</div>

              <div>
                <small>COMPLETE THIS CHALLENGE</small>

                <strong>+120 XP</strong>
              </div>
            </div>
          </aside>
        </div>
        {/* ================= SUBMIT YOUR PROOF ================= */}

        <section className="proof">
          <div className="proof-top">
            <div>
              <div className="eyebrow">PROOF OF PROGRESS</div>

              <h2>Show what you built.</h2>

              <p>
                Your GitHub commit proves you built it. Your LinkedIn post
                proves you shared the journey. Add both to complete Day 12.
              </p>
            </div>

            <div className="proof-day">DAY 12</div>
          </div>

          {/* SUCCESS MESSAGE */}

          {submitted && (
            <div className="submitted-message">
              ✓ Day 12 submitted successfully. Your progress has been recorded.
            </div>
          )}

          {/* PROOF FORM */}

          <form onSubmit={handleSubmit}>
            <div className="proof-grid">
              {/* GITHUB REPOSITORY */}

              <div className="field">
                <label>GitHub repository URL</label>

                <input
                  type="url"
                  name="github"
                  value={proof.github}
                  onChange={handleChange}
                  placeholder="https://github.com/you/day-12"
                  required
                />
              </div>

              {/* COMMIT URL */}

              <div className="field">
                <label>GitHub commit URL</label>

                <input
                  type="url"
                  name="commit"
                  value={proof.commit}
                  onChange={handleChange}
                  placeholder="https://github.com/you/.../commit/..."
                  required
                />
              </div>

              {/* LINKEDIN */}

              <div className="field full">
                <label>LinkedIn post URL</label>

                <input
                  type="url"
                  name="linkedin"
                  value={proof.linkedin}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/posts/..."
                  required
                />
              </div>

              {/* REFLECTION */}

              <div className="field full">
                <label>Reflection</label>

                <textarea
                  name="reflection"
                  value={proof.reflection}
                  onChange={handleChange}
                  placeholder="What did you learn today? What was challenging?"
                  required
                />
              </div>
            </div>

            {/* SUBMIT ROW */}

            <div className="submit-row">
              <p>Complete all 5 steps to finish Day 12.</p>

              <button type="submit" className="submit-button">
                {submitted ? "Day Completed ✓" : "Submit Day 12 →"}
              </button>
            </div>
          </form>
        </section>

        {/* ================= FOOTER ================= */}

        <div className="day-footer">
          <Link to="/dashboard">← Dashboard</Link>

          <span>Day 12 of 60</span>

          <Link to="/day/13">Next Challenge →</Link>
        </div>
      </main>

      {/* ================= MOBILE NAVIGATION ================= */}

      <nav className="mobile-nav">
        <Link to="/">
          <span className="mobile-nav-icon">⌂</span>
          Home
        </Link>

        <Link to="/dashboard">
          <span className="mobile-nav-icon">▦</span>
          Dashboard
        </Link>

        <Link className="active" to="/day/12">
          <span className="mobile-nav-icon">◎</span>
          Today
        </Link>

        <Link to="/dashboard">
          <span className="mobile-nav-icon">♜</span>
          Ranks
        </Link>
      </nav>
    </div>
  );
}

export default ChallengeDay;
