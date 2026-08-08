import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import computerImage from "../assets/computer.jpeg";

function Landing() {
  return (
    <div className="landing-page">
      <Navbar />

      <main>
        {/* ================= HERO ================= */}
        <section className="landing-hero">
          <div className="hero-content">
            <div className="hero-topline">
              <span className="hero-logo-mark">✦</span>
              <span>ABTalks</span>

              <span className="live-pill">✦ 60 DAY CHALLENGE</span>
            </div>

            <h1>
              Build Every Day.
              <br />
              <span>Make Your Progress</span>
              <br />
              Visible in 60 Days.
            </h1>

            <p className="landing-hero-text">
              Complete one focused coding challenge every day. Build your GitHub
              and LinkedIn proof of work, stay consistent, and make your
              learning journey visible.
            </p>

            <div className="landing-hero-actions">
              <Link to="/dashboard" className="landing-primary-btn">
                Start Challenge <span>→</span>
              </Link>

              <Link to="/day/12" className="landing-secondary-btn">
                Explore Challenge
              </Link>
            </div>

            {/* PROOF CHIPS */}
            <div className="proof-chips">
              <div className="proof-chip">
                <span>✓</span>
                60 Days
              </div>

              <div className="proof-chip">
                <span>✓</span>
                Daily Coding
              </div>

              <div className="proof-chip">
                <span>✓</span>
                GitHub Proof
              </div>

              <div className="proof-chip">
                <span>✓</span>
                LinkedIn Proof
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="hero-visual">
            <div className="hero-glow"></div>

            <div className="hero-image-card">
              <img src={computerImage} alt="Student coding" />

              <div className="hero-image-overlay">
                <div>
                  <span>YOUR PROGRESS</span>
                  <strong>Day 12 / 60</strong>
                </div>

                <div className="mini-progress">
                  <div></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TRUST ================= */}
        <section className="landing-section trust-block">
          <div className="trust-heading">
            <span className="eyebrow">BUILT AROUND PROOF OF WORK</span>

            <h2>
              Momentum you
              <br />
              can measure.
            </h2>

            <p>
              ABTalks turns daily coding into visible progress you can actually
              show.
            </p>
          </div>

          <div className="trust-grid">
            <div className="trust-card">
              <strong>60</strong>
              <span>Days of building</span>
            </div>

            <div className="trust-card">
              <strong>1</strong>
              <span>Focused task every day</span>
            </div>

            <div className="trust-card">
              <strong>2</strong>
              <span>Proof channels</span>
            </div>

            <div className="trust-card">
              <strong>∞</strong>
              <span>Skills you can build</span>
            </div>
          </div>
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section className="landing-section how-section">
          <div className="section-heading-new">
            <span className="eyebrow">HOW IT WORKS</span>

            <h2>Four steps. Repeated for 60 days.</h2>

            <p>
              A simple system designed for students who are building after
              college, between classes, and one day at a time.
            </p>
          </div>

          <div className="steps-list">
            <div className="step-item">
              <div className="step-number">1</div>

              <div>
                <h3>Choose Track</h3>

                <p>
                  Pick a learning track such as Web, DSA, or AI and start at a
                  level that matches your skills.
                </p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">2</div>

              <div>
                <h3>Code Daily</h3>

                <p>
                  Complete one focused coding task in roughly 45–60 minutes and
                  keep moving forward.
                </p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">3</div>

              <div>
                <h3>Submit Proof</h3>

                <p>
                  Push your work to GitHub and share your learning progress
                  through LinkedIn.
                </p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">4</div>

              <div>
                <h3>Grow Consistency</h3>

                <p>
                  Build your streak, collect achievements, and create a public
                  record of your learning journey.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= WHY ABTALKS ================= */}
        <section className="landing-section benefits-section">
          <div className="section-heading-new">
            <span className="eyebrow">WHY ABTALKS</span>

            <h2>
              Everything you need
              <br />
              to stay consistent.
            </h2>

            <p>
              More than daily tasks — a system designed to help you learn,
              build, and show your progress.
            </p>
          </div>

          <div className="benefit-list">
            <div className="benefit-card">
              <div className="benefit-icon">✓</div>

              <div>
                <h3>Recruiter visibility</h3>
                <p>
                  Turn consistent work into visible proof that can strengthen
                  your public profile.
                </p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">✓</div>

              <div>
                <h3>Portfolio building</h3>
                <p>
                  Build real work and keep your GitHub activity moving
                  throughout the challenge.
                </p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">✓</div>

              <div>
                <h3>Consistency</h3>
                <p>
                  A small daily commitment makes showing up easier than waiting
                  for the perfect time.
                </p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">✓</div>

              <div>
                <h3>Interview confidence</h3>
                <p>
                  Explain what you built with more confidence because you
                  actually built it.
                </p>
              </div>
            </div>

            <div className="benefit-card ai-benefit">
              <div className="benefit-icon">✦</div>

              <div>
                <h3>AI Learning Companion</h3>
                <p>
                  Get a hint when you're stuck — without simply being given the
                  answer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= STUDENT STORIES ================= */}
        <section className="landing-section stories-section">
          <div className="section-heading-new">
            <span className="eyebrow">STUDENT STORIES</span>

            <h2>Students in the challenge.</h2>

            <p className="mock-note">
              Illustrative profiles for the ABTalks prototype.
            </p>
          </div>

          <div className="stories-grid">
            <article className="story-card">
              <p>
                “The daily task was small enough to fit after college. That made
                it much easier to stay consistent.”
              </p>

              <div className="story-person">
                <div className="avatar">A</div>

                <div>
                  <strong>Aarav</strong>
                  <span>2nd year student · Day 41</span>
                </div>
              </div>
            </article>

            <article className="story-card">
              <p>
                “Instead of only learning tutorials, I finally had work I could
                point to when someone asked what I had built.”
              </p>

              <div className="story-person">
                <div className="avatar">R</div>

                <div>
                  <strong>Riya</strong>
                  <span>3rd year student · Day 60</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="landing-section faq-section">
          <div className="section-heading-new">
            <span className="eyebrow">QUESTIONS STUDENTS ASK</span>

            <h2>Before you start.</h2>
          </div>

          <div className="faq-list">
            <details open>
              <summary>
                Can I miss a day?
                <span>⌃</span>
              </summary>

              <p>
                Yes. Life happens. Missing a day affects your streak, but your
                completed progress and previous work remain. You can continue
                the challenge without starting over.
              </p>
            </details>

            <details>
              <summary>
                Do beginners join?
                <span>⌄</span>
              </summary>

              <p>
                Absolutely. Choose a track and difficulty that matches your
                current level. The goal is consistent progress, not perfection.
              </p>
            </details>

            <details>
              <summary>
                How much time does it take?
                <span>⌄</span>
              </summary>

              <p>
                Most daily challenges are designed around a focused 45–60 minute
                session, making them realistic for students.
              </p>
            </details>

            <details>
              <summary>
                What do I submit?
                <span>⌄</span>
              </summary>

              <p>
                Submit your GitHub repository or commit along with your LinkedIn
                learning post as proof of your daily work.
              </p>
            </details>
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}
        <section className="landing-final-cta">
          <div className="final-cta-icon">✦</div>

          <h2>
            Start Day 1
            <br />
            tonight.
          </h2>

          <p>
            45–60 minutes a day. One focused challenge. One visible step
            forward.
          </p>

          <Link to="/dashboard" className="landing-primary-btn">
            Start Challenge <span>→</span>
          </Link>
        </section>
      </main>
    </div>
  );
}

export default Landing;
