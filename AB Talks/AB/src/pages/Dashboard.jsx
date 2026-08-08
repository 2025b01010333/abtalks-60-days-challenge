import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <div className="page">
      <Navbar />

      <main className="dashboard-page">
        {/* HEADER */}
        <section className="dashboard-header">
          <div>
            <span className="small-label">YOUR JOURNEY</span>

            <h1>
              Keep <span>building.</span>
            </h1>

            <p>You're making progress. One day at a time.</p>
          </div>

          <div className="day-badge">
            <strong>DAY</strong>
            <span>12</span>
            <small>/ 60</small>
          </div>
        </section>

        {/* STREAK + PROGRESS */}
        <section className="dashboard-stats">
          <div className="stat-card streak-card">
            <div className="stat-top">
              <span className="stat-icon">🔥</span>
              <span className="stat-label">CURRENT STREAK</span>
            </div>

            <div className="stat-value">
              11 <small>days</small>
            </div>

            <p>Keep it going today.</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-icon">◔</span>
              <span className="stat-label">PROGRESS</span>
            </div>

            <div className="stat-value">
              20<span>%</span>
            </div>

            <div className="progress-track">
              <div className="progress-fill" style={{ width: "20%" }}></div>
            </div>

            <p>12 of 60 days completed</p>
          </div>
        </section>

        {/* TODAY'S TASK */}
        <section className="today-card">
          <div className="today-top">
            <div>
              <span className="small-label">TODAY'S CHALLENGE</span>

              <h2>
                Build a responsive
                <br />
                developer profile
              </h2>
            </div>

            <span className="day-number">12</span>
          </div>

          <p className="today-description">
            Create a mobile-first profile page that introduces your skills,
            projects and learning journey.
          </p>

          <div className="task-meta">
            <span>⚡ Intermediate</span>
            <span>⏱ 60–90 min</span>
          </div>

          <Link to="/day/12" className="primary-btn dashboard-btn">
            Continue today's challenge →
          </Link>
        </section>

        {/* OVERALL PROGRESS */}
        <section className="journey-section">
          <div className="section-title-row">
            <div>
              <span className="small-label">YOUR JOURNEY</span>
              <h2>60-day progress</h2>
            </div>

            <strong>20%</strong>
          </div>

          <div className="large-progress-track">
            <div className="large-progress-fill" style={{ width: "20%" }}></div>
          </div>

          <div className="progress-info">
            <span>12 completed</span>
            <span>48 remaining</span>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section className="achievement-section">
          <div className="section-title-row">
            <div>
              <span className="small-label">ACHIEVEMENTS</span>
              <h2>You've earned</h2>
            </div>
          </div>

          <div className="achievement-grid">
            <div className="achievement-card earned">
              <div className="achievement-icon">🔥</div>

              <div>
                <h3>First Week</h3>
                <p>7 consecutive days</p>
              </div>

              <span className="check">✓</span>
            </div>

            <div className="achievement-card earned">
              <div className="achievement-icon">⚡</div>

              <div>
                <h3>10 Day Streak</h3>
                <p>Consistency unlocked</p>
              </div>

              <span className="check">✓</span>
            </div>

            <div className="achievement-card locked">
              <div className="achievement-icon">🏆</div>

              <div>
                <h3>Day 30</h3>
                <p>Reach the halfway mark</p>
              </div>

              <span className="lock">○</span>
            </div>
          </div>
        </section>

        {/* STANDING */}
        <section className="standing-card">
          <div className="standing-icon">✦</div>

          <div>
            <span className="small-label">STUDENT STANDING</span>

            <h2>Top 18% this week</h2>

            <p>
              You're ahead of most builders in your cohort. Keep your streak
              alive to move higher.
            </p>
          </div>
        </section>

        {/* MISSED DAY / MOTIVATION */}
        <section className="dashboard-note">
          <span>💡</span>

          <div>
            <strong>Missed a day?</strong>
            <p>Don't restart. Pick up where you left off and keep building.</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
