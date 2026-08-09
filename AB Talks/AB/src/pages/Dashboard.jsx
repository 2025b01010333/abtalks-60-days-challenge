import { useState } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  // ================= STREAK SYSTEM =================

  const [streak, setStreak] = useState(() => {
    const savedStreak = localStorage.getItem("abtalks_streak");

    // Keep 11 as the initial demo streak
    return savedStreak ? Number(savedStreak) : 11;
  });

  const [streakAtRisk, setStreakAtRisk] = useState(() => {
    return localStorage.getItem("abtalks_streak_at_risk") === "true";
  });

  const [streakRestored, setStreakRestored] = useState(false);

  const restoreStreak = () => {
    setStreakAtRisk(false);
    setStreakRestored(true);

    localStorage.setItem("abtalks_streak_at_risk", "false");
    localStorage.setItem("abtalks_streak", String(streak));
  };
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);

  return (
    <div className="ab-dashboard">
      {/* ================= NAVBAR ================= */}
      <header className="dash-navbar">
        <Link to="/" className="dash-logo">
          <div className="dash-logo-box">AB</div>
          <span>
            AB<span>Talks</span>
          </span>
        </Link>

        <nav className="dash-nav-links">
          <Link className="active" to="/dashboard">
            Dashboard
          </Link>

          <Link to="/day/12">Challenges</Link>

          <a href="#progress">Progress</a>
        </nav>

        <div className="dash-nav-right">
          {/* ================= NOTIFICATION ================= */}
          <div className="notification-wrapper">
            <button
              className="dash-notification"
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfile(false);
              }}
              aria-label="Notifications"
            >
              ♢<i></i>
            </button>

            {showNotifications && (
              <div className="notification-dropdown">
                <div className="dropdown-header">
                  <strong>Notifications</strong>

                  <button onClick={() => setShowNotifications(false)}>×</button>
                </div>

                <div className="notification-item">
                  <div className="notification-icon">🔥</div>

                  <div>
                    <strong>Your next challenge is waiting!</strong>

                    <p>
                      Day 12 is ready. Keep your streak going with today's
                      challenge.
                    </p>

                    <span>Just now</span>
                  </div>
                </div>

                <Link
                  to="/day/12"
                  className="notification-action"
                  onClick={() => setShowNotifications(false)}
                >
                  View today's challenge →
                </Link>
              </div>
            )}
          </div>

          {/* ================= PROFILE ================= */}
          <div className="profile-wrapper">
            <button
              className="dash-profile"
              onClick={() => {
                setShowProfile(!showProfile);
                setShowNotifications(false);
              }}
            >
              <div className="dash-avatar">AS</div>

              <div className="dash-profile-text">
                <strong>Aarav Sharma</strong>
                <span>Student</span>
              </div>

              <span className="dash-chevron">{showProfile ? "⌃" : "⌄"}</span>
            </button>

            {/* PROFILE DROPDOWN */}
            {showProfile && (
              <div className="profile-dropdown">
                <div className="profile-dropdown-user">
                  <div className="profile-large-avatar">AS</div>

                  <div>
                    <strong>Aarav Sharma</strong>

                    <span>Student Account</span>
                  </div>
                </div>

                <div className="profile-divider"></div>

                <button
                  className="profile-menu-item"
                  onClick={() => {
                    setShowProfile(false);
                  }}
                >
                  👤
                  <span>My Profile</span>
                </button>

                <button
                  className="profile-menu-item"
                  onClick={() => {
                    setShowProfile(false);
                    setShowSignIn(true);
                  }}
                >
                  🔐
                  <span>Sign in / Switch account</span>
                </button>

                <button
                  className="profile-menu-item"
                  onClick={() => {
                    setShowProfile(false);
                  }}
                >
                  ⚙️
                  <span>Account settings</span>
                </button>

                <div className="profile-divider"></div>

                <button
                  className="profile-menu-item logout"
                  onClick={() => {
                    setShowProfile(false);
                  }}
                >
                  ↪<span>Sign out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ================= CONTENT ================= */}
      <main className="dash-container">
        {/* WELCOME */}
        <section className="dash-welcome">
          <div>
            <div className="dash-eyebrow">YOUR ABTALKS JOURNEY</div>

            <h1>
              Good evening,
              <br />
              <span>Aarav 👋</span>
            </h1>

            <p>Ready to keep your momentum going?</p>
          </div>

          <div className="dash-day">
            <span>DAY</span>
            <strong>12</strong>
            <small>of 60</small>
          </div>
        </section>

        {/* ================= STATS ================= */}
        <section className="dash-stats">
          <article className="dash-stat-card">
            <div className="dash-stat-top">
              <span>🔥 CURRENT STREAK</span>
              <b>↗</b>
            </div>

            <div className="dash-stat-number">
              {streak}
              <small>days</small>
            </div>

            <p>You're on a roll. Keep showing up.</p>

            <div className="dash-progress-info">
              <span>11 days</span>
              <span>15 day goal</span>
            </div>

            <div className="dash-progress">
              <div style={{ width: "73%" }}></div>
            </div>
            {streakAtRisk && (
              <div className="streak-recovery">
                <div>
                  <strong>⚠️ Missed a day?</strong>
                  <p>Your streak is at risk, but you can restore it.</p>
                </div>

                <button onClick={restoreStreak}>Restore Streak</button>
              </div>
            )}

            {streakRestored && (
              <div className="streak-restored">
                🔥 Streak restored! Keep your momentum going.
              </div>
            )}
          </article>

          <article className="dash-stat-card">
            <div className="dash-stat-top">
              <span>⚡ TOTAL XP</span>
              <b>✦</b>
            </div>

            <div className="dash-stat-number">
              880
              <small>XP</small>
            </div>

            <p>120 XP until your next badge.</p>

            <div className="dash-xp-bottom">
              <span>Next milestone</span>
              <strong>1,000 XP</strong>
            </div>
          </article>
        </section>

        {/* ================= TODAY ================= */}
        <section className="dash-today">
          <div className="dash-today-content">
            <div className="dash-eyebrow">TODAY'S CHALLENGE</div>

            <h2>
              Build a Responsive
              <br />
              <span>Landing Page</span>
            </h2>

            <p>
              Put your HTML and CSS skills into practice by building a clean,
              responsive landing page from scratch.
            </p>

            <div className="dash-tags">
              <span>💻 Web Development</span>
              <span>⏱ 45 min</span>
              <span>⭐ +80 XP</span>
              <span>Intermediate</span>
            </div>

            <Link to="/day/12" className="dash-start-btn">
              Start Today's Challenge
              <span>→</span>
            </Link>
          </div>

          <div className="dash-today-number">
            <span>DAY</span>
            <strong>12</strong>
            <small>/60</small>
          </div>
        </section>

        {/* ================= CONSISTENCY ================= */}
        <section className="dash-section" id="progress">
          <div className="dash-section-heading">
            <div>
              <div className="dash-eyebrow">CONSISTENCY</div>

              <h2>Weekly activity</h2>
            </div>

            <strong>5 / 7 days</strong>
          </div>

          <div className="dash-week-card">
            {[
              ["M", true],
              ["T", true],
              ["W", true],
              ["T", true],
              ["F", true],
              ["S", false],
              ["S", false],
            ].map(([day, done], index) => (
              <div className="dash-week-day" key={index}>
                <span>{day}</span>

                <div className={done ? "done" : ""}>{done && "✓"}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= ACHIEVEMENTS ================= */}
        <section className="dash-section">
          <div className="dash-section-heading">
            <div>
              <div className="dash-eyebrow">ACHIEVEMENTS</div>

              <h2>Your badges</h2>
            </div>

            <span className="dash-earned">2 of 6 earned</span>
          </div>

          <div className="dash-achievements">
            <div className="dash-achievement earned">
              <div className="achievement-symbol">🔥</div>

              <div>
                <h3>First Week</h3>
                <p>7 day streak</p>
              </div>

              <b>✓</b>
            </div>

            <div className="dash-achievement earned">
              <div className="achievement-symbol">⚡</div>

              <div>
                <h3>Momentum</h3>
                <p>10 day streak</p>
              </div>

              <b>✓</b>
            </div>

            <div className="dash-achievement locked">
              <div className="achievement-symbol">🏆</div>

              <div>
                <h3>30 Days</h3>
                <p>Keep building</p>
              </div>

              <b>🔒</b>
            </div>

            <div className="dash-achievement locked">
              <div className="achievement-symbol">🏅</div>

              <div>
                <h3>60 Days</h3>
                <p>Challenge complete</p>
              </div>

              <b>🔒</b>
            </div>
          </div>
        </section>

        {/* ================= STANDING ================= */}
        <section className="dash-standing">
          <div className="standing-symbol">↗</div>

          <div>
            <div className="dash-eyebrow">YOUR STANDING</div>

            <h2>You're ahead of 72% of builders.</h2>

            <p>
              Your consistency is putting you ahead. Keep showing up and keep
              building.
            </p>
          </div>
        </section>

        {/* ================= TONIGHT ================= */}
        <section className="dash-tonight">
          <div className="tonight-symbol">🌙</div>

          <div>
            <strong>Tonight's goal</strong>

            <p>
              Spend 45 focused minutes on today's challenge. One small step is
              still progress.
            </p>
          </div>
        </section>
      </main>

      {/* ================= MOBILE NAV ================= */}
      <nav className="dash-mobile-nav">
        <Link to="/">
          <span>⌂</span>
          Home
        </Link>

        <Link to="/day/12">
          <span>◈</span>
          Challenges
        </Link>

        <a href="#progress">
          <span>◔</span>
          Progress
        </a>

        <button onClick={() => setShowProfile(true)}>
          <span>○</span>
          Profile
        </button>
      </nav>

      {/* ================= SIGN IN MODAL ================= */}
      {showSignIn && (
        <div className="signin-overlay" onClick={() => setShowSignIn(false)}>
          <div className="signin-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="signin-close"
              onClick={() => setShowSignIn(false)}
            >
              ×
            </button>

            <div className="signin-logo">AB</div>

            <h2>Welcome back</h2>

            <p>Sign in to continue your ABTalks journey.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setShowSignIn(false);
              }}
            >
              <label>Email</label>

              <input type="email" placeholder="you@example.com" required />

              <label>Password</label>

              <input
                type="password"
                placeholder="Enter your password"
                required
              />

              <button type="submit" className="signin-button">
                Sign In
              </button>
            </form>

            <div className="signin-divider">
              <span>or</span>
            </div>

            <button
              className="continue-button"
              onClick={() => setShowSignIn(false)}
            >
              Continue as Aarav Sharma
            </button>

            <small>Authentication will be connected later.</small>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
