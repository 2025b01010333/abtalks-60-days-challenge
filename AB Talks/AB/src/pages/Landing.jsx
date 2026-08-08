import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Landing() {
  return (
    <>
      <Navbar />

      <main className="landing">
        {/* HERO */}
        <section className="hero">
          <div className="hero-badge">✦ 60 DAY CODING CHALLENGE</div>

          <h1>
            60 days.
            <br />
            Build every day.
            <br />
            <span>Make your progress visible.</span>
          </h1>

          <p className="hero-text">
            Pick a track, take on a daily coding challenge, and build a public
            learning streak with proof of the work you do.
          </p>

          <div className="hero-buttons">
            <Link to="/dashboard" className="primary-btn">
              🚀 Start the challenge
            </Link>

            <Link to="/day/12" className="secondary-btn">
              Preview a challenge day
            </Link>
          </div>
        </section>

        {/* TRUST / SIMPLE EXPLANATION */}
        <section className="trust-section">
          <div className="section-heading">
            <span>HOW ABTALKS WORKS</span>

            <h2>
              Build consistently.
              <br />
              Show your work.
            </h2>

            <p>
              Every day gives you something practical to build. Your GitHub
              commit and LinkedIn post become proof that you showed up and
              shipped.
            </p>
          </div>

          <div className="system-card">
            <div className="system-number">01</div>

            <div>
              <h3>Choose your track</h3>

              <p>
                Start with a learning track that matches the skills you want to
                develop.
              </p>
            </div>
          </div>

          <div className="system-card">
            <div className="system-number">02</div>

            <div>
              <h3>Take today's challenge</h3>

              <p>
                Work on one practical coding task and make progress at your own
                pace.
              </p>
            </div>
          </div>

          <div className="system-card">
            <div className="system-number">03</div>

            <div>
              <h3>Submit your proof</h3>

              <p>
                Share your GitHub repository or commit and your LinkedIn post to
                record today's work.
              </p>
            </div>
          </div>

          <div className="system-card">
            <div className="system-number">04</div>

            <div>
              <h3>Keep your streak going</h3>

              <p>
                Track your consistency, celebrate milestones and make your
                learning journey visible.
              </p>
            </div>
          </div>
        </section>

        {/* PROOF OF WORK */}
        <section className="proof-section">
          <div className="proof-card">
            <div className="proof-icon">✓</div>

            <div>
              <span className="small-label">DAILY PROOF OF WORK</span>

              <h2>
                Your progress should
                <br />
                be easy to prove.
              </h2>

              <p>
                One GitHub commit.
                <br />
                One LinkedIn post.
                <br />
                One more day of consistency.
              </p>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="final-cta">
          <div className="trophy">🏆</div>

          <h2>
            Day 1 starts when
            <br />
            you decide to build.
          </h2>

          <p>
            Don't wait for the perfect project. Start with today's challenge and
            build from there.
          </p>

          <Link to="/dashboard" className="primary-btn">
            Start building →
          </Link>
        </section>
      </main>
    </>
  );
}

export default Landing;
