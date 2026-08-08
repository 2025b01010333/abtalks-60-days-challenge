import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function ChallengeDay() {
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!github || !linkedin) {
      return;
    }

    setSubmitted(true);
  };

  return (
    <>
      <Navbar />

      <main className="challenge-page">
        {/* BACK */}
        <Link to="/dashboard" className="back-link">
          ← Back to dashboard
        </Link>

        {/* DAY HEADER */}
        <section className="day-header">
          <div className="day-label">
            DAY 12 <span>/ 60</span>
          </div>

          <h1>
            Build a responsive
            <br />
            <span>developer profile</span>
          </h1>

          <p>
            Create a personal developer profile that introduces who you are,
            what you build, and the skills you're developing.
          </p>

          <div className="challenge-tags">
            <span>⚡ Intermediate</span>
            <span>⏱ 60–90 min</span>
            <span>💻 Web Development</span>
          </div>
        </section>

        {/* TASK */}
        <section className="task-card">
          <div className="card-label">TODAY'S TASK</div>

          <h2>Build your developer profile</h2>

          <p>
            Your profile is often the first thing someone sees when they
            discover your work. Build a simple, responsive page that tells your
            story as a developer.
          </p>

          <div className="task-divider"></div>

          <h3>What to build</h3>

          <ul className="task-list">
            <li>Create a responsive developer profile page.</li>

            <li>
              Add your name, short introduction and current learning focus.
            </li>

            <li>Show at least three technical skills.</li>

            <li>Include links to your GitHub and LinkedIn profiles.</li>

            <li>Make the page work well on mobile and desktop.</li>
          </ul>
        </section>

        {/* COMPLETION */}
        <section className="completion-card">
          <div className="card-label">DONE WHEN</div>

          <div className="completion-item">
            <span>01</span>
            <p>Your profile page is working.</p>
          </div>

          <div className="completion-item">
            <span>02</span>
            <p>Your changes are pushed to GitHub.</p>
          </div>

          <div className="completion-item">
            <span>03</span>
            <p>You share your progress on LinkedIn.</p>
          </div>
        </section>

        {/* SUBMISSION */}
        <section className="submission-section">
          <div className="submission-heading">
            <span className="card-label">PROOF OF WORK</span>

            <h2>Show that you shipped.</h2>

            <p>
              Add links to today's work. Your submission becomes part of your
              public learning streak.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="submission-form">
            {/* GITHUB */}
            <div className="input-group">
              <label htmlFor="github">GitHub repository or commit</label>

              <input
                id="github"
                type="url"
                placeholder="https://github.com/username/repository"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
              />

              <small>
                Share the repository or the specific commit for today's work.
              </small>
            </div>

            {/* LINKEDIN */}
            <div className="input-group">
              <label htmlFor="linkedin">LinkedIn post</label>

              <input
                id="linkedin"
                type="url"
                placeholder="https://linkedin.com/posts/..."
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
              />

              <small>
                Share your learning progress and what you built today.
              </small>
            </div>

            {/* SUBMIT */}
            <button type="submit" className="submit-button">
              Submit today's proof →
            </button>
          </form>

          {/* SUCCESS */}
          {submitted && (
            <div className="submission-success">
              <span>✓</span>

              <div>
                <strong>Day 12 submitted!</strong>

                <p>
                  Your proof of work has been recorded. Keep the streak alive.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* HELPFUL TIP */}
        <section className="challenge-tip">
          <span>💡</span>

          <div>
            <strong>Don't overthink it.</strong>

            <p>
              The goal isn't to build something perfect. Ship something useful,
              learn from it, and come back tomorrow.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

export default ChallengeDay;
