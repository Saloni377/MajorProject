import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearAuthSession, fetchDashboardSummary, getAuthSession } from "../services/authService";
import "../styles/Dashboard.css";
import "../styles/HistoryTrends.css";

function toNumberOrNull(value) {
  if (value === null || value === undefined || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function average(values) {
  const valid = values.filter((value) => Number.isFinite(value));
  if (valid.length === 0) return null;
  return valid.reduce((sum, value) => sum + value, 0) / valid.length;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function formatNumber(value, digits = 0) {
  return Number.isFinite(value) ? Number(value).toFixed(digits) : "--";
}

function formatDate(dateInput) {
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

function buildPath(values, width, height, min, max, pad = 18) {
  const innerWidth = Math.max(width - pad * 2, 1);
  const innerHeight = Math.max(height - pad * 2, 1);
  const total = Math.max(values.length - 1, 1);
  const points = [];
  let path = "";
  let started = false;

  values.forEach((value, index) => {
    if (!Number.isFinite(value)) {
      started = false;
      return;
    }

    const x = pad + (values.length <= 1 ? innerWidth / 2 : (index / total) * innerWidth);
    const ratio = (value - min) / (max - min || 1);
    const y = pad + (1 - clamp(ratio, 0, 1)) * innerHeight;
    points.push({ x, y, value });
    path += `${started ? " L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`;
    started = true;
  });

  return { path, points };
}

function buildConicGradient(parts, fallback = "#e5ebf8") {
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  if (!total) return `conic-gradient(${fallback} 0 100%)`;

  let cursor = 0;
  const stops = parts.map((part) => {
    const start = cursor;
    cursor += (part.value / total) * 100;
    return `${part.color} ${start.toFixed(2)}% ${cursor.toFixed(2)}%`;
  });

  return `conic-gradient(${stops.join(", ")})`;
}

export default function HistoryTrendsPage() {
  const navigate = useNavigate();
  const session = getAuthSession();

  const [range, setRange] = useState("1w");
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError("");

    fetchDashboardSummary(range)
      .then((payload) => {
        if (mounted) setDashboard(payload);
      })
      .catch((requestError) => {
        if (mounted) setError(requestError?.message || "Failed to load history and trends.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [range]);

  const userName = dashboard?.user?.name || session?.user?.name || "User";
  const weeklyTrend = Array.isArray(dashboard?.weekly_trend) ? dashboard.weekly_trend : [];
  const trends = dashboard?.history_trends || {};

  const labels = Array.isArray(trends.labels) && trends.labels.length > 0
    ? trends.labels
    : weeklyTrend.map((row) => row.day_label || "");

  const stressSeries = (Array.isArray(trends.stress) ? trends.stress : weeklyTrend.map((row) => row.value)).map((value) => {
    const numeric = toNumberOrNull(value);
    return Number.isFinite(numeric) ? numeric : 0;
  });

  const moodSeries = (Array.isArray(trends.mood) ? trends.mood : []).map(toNumberOrNull);
  const sleepSeries = (Array.isArray(trends.sleep) ? trends.sleep : []).map(toNumberOrNull);
  const supportSeries = (Array.isArray(trends.support) ? trends.support : []).map(toNumberOrNull);
  const studySeries = (Array.isArray(trends.study) ? trends.study : []).map(toNumberOrNull);
  const needsSeries = (Array.isArray(trends.needs) ? trends.needs : []).map(toNumberOrNull);

  const analyzedStress = stressSeries.filter((value) => Number.isFinite(value) && value > 0);
  const averageStress = average(analyzedStress);
  const highestStress = analyzedStress.length > 0 ? Math.max(...analyzedStress) : null;
  const lowDays = analyzedStress.filter((value) => value < 34).length;
  const mediumDays = analyzedStress.filter((value) => value >= 34 && value < 67).length;
  const highDays = analyzedStress.filter((value) => value >= 67).length;
  const totalAnalyzed = analyzedStress.length;

  const stressChart = useMemo(() => buildPath(stressSeries, 780, 270, 0, 100, 24), [stressSeries]);
  const moodChart = useMemo(() => {
    const moodValues = moodSeries.map((value) => (Number.isFinite(value) ? value * 2 : null));
    const sleepValues = sleepSeries.map((value) => (Number.isFinite(value) ? clamp(value, 0, 10) : null));
    return {
      mood: buildPath(moodValues, 660, 230, 0, 10, 22),
      sleep: buildPath(sleepValues, 660, 230, 0, 10, 22)
    };
  }, [moodSeries, sleepSeries]);

  const rangeText = useMemo(() => {
    if (!weeklyTrend.length) return "No date range";
    const start = formatDate(weeklyTrend[0]?.day);
    const end = formatDate(weeklyTrend[weeklyTrend.length - 1]?.day);
    return start && end ? `${start} - ${end}` : "No date range";
  }, [weeklyTrend]);

  const stressDonutStyle = useMemo(() => buildConicGradient([
    { value: lowDays, color: "#69cfa4" },
    { value: mediumDays, color: "#ffbe49" },
    { value: highDays, color: "#ff7464" }
  ]), [lowDays, mediumDays, highDays]);

  const stressBreakdown = totalAnalyzed > 0 ? [
    { label: "Low", value: Math.round((lowDays / totalAnalyzed) * 100), color: "#69cfa4" },
    { label: "Medium", value: Math.round((mediumDays / totalAnalyzed) * 100), color: "#ffbe49" },
    { label: "High", value: Math.round((highDays / totalAnalyzed) * 100), color: "#ff7464" }
  ] : [
    { label: "Low", value: 0, color: "#69cfa4" },
    { label: "Medium", value: 0, color: "#ffbe49" },
    { label: "High", value: 0, color: "#ff7464" }
  ];

  const lifestyleItems = [
    { label: "Sleep", value: average(sleepSeries), color: "#6fb0ff" },
    { label: "Support", value: average(supportSeries), color: "#66d0ae" },
    { label: "Study", value: average(studySeries), color: "#8d97ff" },
    { label: "Needs", value: average(needsSeries), color: "#ffbe49" }
  ];

  const onLogout = () => {
    clearAuthSession();
    navigate("/", { replace: true });
  };

  return (
    <main className="dashboard-layout history-page">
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
          <button type="button" className="active">History &amp; Trends</button>
          <button type="button" onClick={() => navigate("/analysis")}>Insights &amp; Analysis</button>
          <button type="button" onClick={() => navigate("/settings")}>Settings</button>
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

      <section className="dashboard-main history-content">
        <header className="history-topbar">
          <div className="history-title-wrap">
            <div className="history-brand-badge">AI</div>
            <div>
              <h1>History &amp; Trends</h1>
              <p>{userName}</p>
            </div>
          </div>

          <div className="history-toolbar">
            <div className="history-range-group" role="tablist" aria-label="Trend range">
              <button type="button" className={range === "1w" ? "active" : ""} onClick={() => setRange("1w")}>1 Week</button>
              <button type="button" className={range === "1m" ? "active" : ""} onClick={() => setRange("1m")}>1 Month</button>
            </div>
            <button type="button" className="history-primary-btn" onClick={onLogout}>Logout</button>
          </div>
        </header>

        <div className="history-meta-row">{rangeText}</div>

        {loading ? <div className="history-state">Loading history...</div> : null}
        {!loading && error ? <div className="history-state error">{error}</div> : null}

        {!loading && !error ? (
          <>
            <section className="history-stats-grid">
              <article className="history-stat-card">
                <div className="history-stat-icon stat-blue">◎</div>
                <div>
                  <span>Avg Stress</span>
                  <strong>{formatNumber(averageStress, 0)}</strong>
                </div>
                <div className="history-stat-arrow">→</div>
              </article>

              <article className="history-stat-card">
                <div className="history-stat-icon stat-amber">▲</div>
                <div>
                  <span>Highest</span>
                  <strong>{formatNumber(highestStress, 0)}</strong>
                </div>
                <div className="history-stat-arrow">→</div>
              </article>

              <article className="history-stat-card">
                <div className="history-stat-icon stat-gold">☼</div>
                <div>
                  <span>Low Days</span>
                  <strong>{lowDays}</strong>
                </div>
                <div className="history-stat-arrow">→</div>
              </article>

              <article className="history-stat-card">
                <div className="history-stat-icon stat-red">▲</div>
                <div>
                  <span>High Days</span>
                  <strong>{highDays}</strong>
                </div>
                <div className="history-stat-arrow">→</div>
              </article>
            </section>

            <section className="history-grid-row">
              <article className="history-card history-trend-card">
                <div className="history-card-head">
                  <div>
                    <h2>Stress Trend</h2>
                    <p>Last {range === "1m" ? "30" : "7"} Days</p>
                  </div>
                  <span className="history-date-pill">{rangeText}</span>
                </div>

                {stressSeries.length === 0 ? (
                  <p className="history-empty">No stress data available for this range.</p>
                ) : (
                  <>
                    <svg viewBox="0 0 780 270" className="history-stress-chart" role="img" aria-label="Stress trend chart">
                      <defs>
                        <linearGradient id="stressGlow" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#ffbb43" stopOpacity="0.28" />
                          <stop offset="100%" stopColor="#ffbb43" stopOpacity="0.02" />
                        </linearGradient>
                      </defs>
                      <path className="history-stress-area" d={`${stressChart.path} L 744 246 L 36 246 Z`} />
                      <path className="history-stress-line" d={stressChart.path} />
                      {stressChart.points.map((point, index) => (
                        <circle key={`stress-${index}`} cx={point.x} cy={point.y} r="4" className="history-stress-point" />
                      ))}
                    </svg>

                    <div className="history-axis-labels">
                      {labels.map((label, index) => (
                        <span key={`stress-label-${index}`}>{label || "-"}</span>
                      ))}
                    </div>
                  </>
                )}
              </article>

              <article className="history-card history-breakdown-card">
                <h2>Stress Breakdown</h2>
                <div className="history-donut-wrap">
                  <div className="history-donut" style={{ background: stressDonutStyle }}>
                    <div className="history-donut-hole">
                      <strong>{Number.isFinite(averageStress) ? Math.round(averageStress) : 0}%</strong>
                    </div>
                  </div>

                  <div className="history-breakdown-side">
                    {stressBreakdown.map((item) => (
                      <div className="history-breakdown-item" key={item.label}>
                        <span className="history-breakdown-percent">{item.value}%</span>
                        <span className="history-breakdown-dot" style={{ background: item.color }} />
                        <span className="history-breakdown-label">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="history-breakdown-legend">
                  {stressBreakdown.map((item) => (
                    <div key={`legend-${item.label}`}>
                      <i style={{ background: item.color }} />
                      <span>{item.label}</span>
                      <strong>{item.value}%</strong>
                    </div>
                  ))}
                </div>
              </article>
            </section>

            <section className="history-grid-row history-grid-bottom">
              <article className="history-card history-mood-card">
                <h2>Mood vs Sleep</h2>
                <div className="history-mini-legend">
                  <span><i className="legend mood" />Mood</span>
                  <span><i className="legend sleep" />Sleep</span>
                </div>

                {moodSeries.every((value) => !Number.isFinite(value)) && sleepSeries.every((value) => !Number.isFinite(value)) ? (
                  <p className="history-empty">No mood or sleep data available for this range.</p>
                ) : (
                  <>
                    <svg viewBox="0 0 660 230" className="history-mood-chart" role="img" aria-label="Mood versus sleep chart">
                      <path className="history-mood-line mood" d={moodChart.mood.path} />
                      <path className="history-mood-line sleep" d={moodChart.sleep.path} />
                      {moodChart.mood.points.map((point, index) => (
                        <circle key={`mood-${index}`} cx={point.x} cy={point.y} r="3.6" className="history-mood-point mood" />
                      ))}
                      {moodChart.sleep.points.map((point, index) => (
                        <circle key={`sleep-${index}`} cx={point.x} cy={point.y} r="3.6" className="history-mood-point sleep" />
                      ))}
                    </svg>

                    <div className="history-axis-labels small">
                      {labels.map((label, index) => (
                        <span key={`mood-label-${index}`}>{label || "-"}</span>
                      ))}
                    </div>
                  </>
                )}
              </article>

              <article className="history-card history-lifestyle-card">
                <h2>Lifestyle Scores</h2>

                <div className="history-lifestyle-list">
                  {lifestyleItems.map((item) => {
                    const percent = Number.isFinite(item.value) ? clamp((item.value / 5) * 100, 0, 100) : 0;
                    return (
                      <div className="history-lifestyle-row" key={item.label}>
                        <div className="history-lifestyle-label">
                          <span className="history-lifestyle-dot" style={{ background: item.color }} />
                          <span>{item.label}</span>
                        </div>
                        <div className="history-lifestyle-track">
                          <span style={{ width: `${percent}%`, background: item.color }} />
                        </div>
                        <strong>{formatNumber(item.value ? (item.value / 5) * 100 : null, 0)}%</strong>
                      </div>
                    );
                  })}
                </div>
              </article>
            </section>
          </>
        ) : null}
      </section>
    </main>
  );
}
