import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  changeUserPassword,
  clearAuthSession,
  fetchUserReviews,
  getAuthSession,
  submitUserReview
} from "../services/authService";
import "../styles/Dashboard.css";
import "../styles/Settings.css";

function Toggle({ checked, onChange, label, hint }) {
  return (
    <label className="settings-toggle-row">
      <span>
        <strong>{label}</strong>
        <small>{hint}</small>
      </span>
      <button
        type="button"
        className={`settings-toggle ${checked ? "on" : "off"}`}
        onClick={() => onChange(!checked)}
        aria-pressed={checked}
      >
        <span />
      </button>
    </label>
  );
}

export default function SettingsPage() {
  const navigate = useNavigate();
  const session = getAuthSession();
  const userName = session?.user?.name || "Sarah Williams";
  const userEmail = session?.user?.email || "sarah.williams@email.com";

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(true);
  const [dataAnon, setDataAnon] = useState(true);
  const [exportData, setExportData] = useState(true);
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    let active = true;

    fetchUserReviews(6)
      .then((payload) => {
        if (!active) return;
        setReviews(Array.isArray(payload?.items) ? payload.items : []);
      })
      .catch(() => {
        if (!active) return;
        setReviews([]);
      })
      .finally(() => {
        if (!active) return;
        setReviewsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLogout = () => {
    clearAuthSession();
    navigate("/", { replace: true });
  };

  const handleSave = async () => {
    setPasswordMessage("");
    setPasswordError("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill all password fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters.");
      return;
    }

    setPasswordSaving(true);
    try {
      const response = await changeUserPassword({ currentPassword, newPassword });
      setPasswordMessage(response?.message || "Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      setPasswordError(error?.message || "Failed to change password.");
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleSubmitFeedback = async () => {
    const text = feedback.trim();
    if (!text) {
      setSubmitError("Please enter feedback before submitting.");
      return;
    }

    setSubmitError("");
    setSubmitLoading(true);

    try {
      const response = await submitUserReview({ rating, feedback: text });
      if (response?.item) {
        setReviews((prev) => [response.item, ...prev].slice(0, 6));
      }
      setFeedback("");
      setRating(5);
    } catch (error) {
      setSubmitError(error?.message || "Failed to submit feedback.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const renderStars = (count) => "★".repeat(Math.max(0, Math.min(5, Number(count) || 0)));

  return (
    <main className="dashboard-layout settings-page">
      <aside className="dashboard-sidebar history-sidebar">
        <div className="dashboard-brand">
          <div className="dashboard-logo">AI</div>
          <div>
            <h2>AI Health Monitor</h2>
            <p>Stress &amp; Wellness System</p>
          </div>
        </div>

        <nav className="dashboard-nav history-nav">
          <button type="button" onClick={() => navigate("/dashboard")}>Dashboard</button>
          <button type="button" onClick={() => navigate("/history-trends")}>History &amp; Trends</button>
          <button type="button" onClick={() => navigate("/analysis")}>Insights &amp; Analysis</button>
          <button type="button" className="active">Settings</button>
        </nav>

        <div className="system-status">
          <h3>System Status</h3>
          <p>All models active</p>
          <ul>
            <li>Posture AI <span>Active</span></li>
            <li>Voice AI <span>Active</span></li>
            <li>Text AI <span>Active</span></li>
          </ul>
        </div>
      </aside>

      <section className="dashboard-main history-content settings-content">
        <header className="history-topbar settings-topbar">
          <div className="history-title-wrap">
            <div className="history-brand-badge">AI</div>
            <div>
              <h1>Settings</h1>
              <p>Manage your account and preferences</p>
            </div>
          </div>

          <div className="history-toolbar">
            <button type="button" className="history-primary-btn" onClick={handleLogout}>Logout</button>
          </div>
        </header>

        <section className="settings-card">
          <div className="settings-card-head">
            <h2>Account Settings</h2>
          </div>

          <div className="settings-profile">
            <div className="settings-avatar" aria-hidden="true">SW</div>
            <div>
              <h3>{userName}</h3>
              <p>{userEmail}</p>
            </div>
          </div>

          <div className="settings-form-grid">
            <label className="settings-field settings-field-block">
              <span>Email</span>
              <input type="text" value={userEmail} readOnly />
            </label>

            <label className="settings-field settings-field-block">
              <span>Current Password</span>
              <input
                type="password"
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                placeholder="Enter current password"
              />
            </label>

            <label className="settings-field settings-field-block">
              <span>New Password</span>
              <input
                type="password"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                placeholder="Minimum 8 characters"
              />
            </label>

            <label className="settings-field settings-field-block">
              <span>Confirm Password</span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Re-enter new password"
              />
            </label>

            <button type="button" className="settings-save" onClick={handleSave} disabled={passwordSaving}>
              {passwordSaving ? "Saving..." : "Save Password"}
            </button>
          </div>

          {passwordError ? <p className="settings-password-error">{passwordError}</p> : null}
          {passwordMessage ? <p className="settings-password-message">{passwordMessage}</p> : null}
        </section>

        <section className="settings-card">
          <div className="settings-card-head">
            <h2>Notification Preferences</h2>
          </div>

          <div className="settings-toggles-grid">
            <Toggle
              checked={emailNotifications}
              onChange={setEmailNotifications}
              label="Email Notifications"
              hint="Get reports and insights via email."
            />
            <Toggle
              checked={weeklySummary}
              onChange={setWeeklySummary}
              label="Receive Weekly Summary"
              hint="Get a weekly summary of your stress data."
            />
            <Toggle
              checked={dataAnon}
              onChange={setDataAnon}
              label="Data Anonymization"
              hint="Anonymize your data for additional privacy."
            />
            <Toggle
              checked={exportData}
              onChange={setExportData}
              label="Export Data"
              hint="Download or delete your data."
            />
          </div>
        </section>

        <section className="settings-card settings-feedback-card">
          <div className="settings-card-head">
            <h2>Share Your Feedback</h2>
          </div>

          <div className="settings-feedback-row">
            <div>
              <p className="settings-feedback-label">How would you rate your experience?</p>
              <div className="settings-stars" aria-label="rating">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={`settings-star-btn ${value <= rating ? "active" : ""}`}
                    onClick={() => setRating(value)}
                    aria-label={`Set rating ${value}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <textarea
              value={feedback}
              onChange={(event) => setFeedback(event.target.value)}
              placeholder="Write your feedback..."
            />

            <button type="button" className="settings-submit" onClick={handleSubmitFeedback} disabled={submitLoading}>
              {submitLoading ? "Submitting..." : "Submit Feedback"}
            </button>
          </div>

          {submitError ? <p className="settings-submit-error">{submitError}</p> : null}

          <div className="settings-review-list">
            <h3>Recent Reviews</h3>
            {reviewsLoading ? <p className="settings-review-empty">Loading reviews...</p> : null}
            {!reviewsLoading && reviews.length === 0 ? <p className="settings-review-empty">No reviews yet.</p> : null}

            {!reviewsLoading && reviews.length > 0
              ? reviews.map((item) => (
                <article key={item.id} className="settings-review-item">
                  <div className="settings-review-meta">
                    <strong>{renderStars(item.rating)}</strong>
                    <span>{new Date(item.created_at).toLocaleDateString()}</span>
                  </div>
                  <p>{item.feedback || "No comment"}</p>
                </article>
              ))
              : null}
          </div>
        </section>
      </section>
    </main>
  );
}
