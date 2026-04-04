import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/HistoryTrends.css";
import {
  clearAuthSession,
  fetchDashboardSummary,
  getAuthSession
} from "../services/authService";

function clamp(min, value, max) {
  return Math.max(min, Math.min(max, value));
}

function average(values) {
  const valid = values.filter((value) => Number.isFinite(value));
  if (valid.length === 0) return null;
  return valid.reduce((sum, value) => sum + value, 0) / valid.length;
}

function toNullableNumber(value) {
  if (value === null || value === undefined || value === "") return null;
  const numericValue = Number(value);
  return Number.isFinite(numericValue) ? numericValue : null;
}

function formatRangeDate(dateInput) {
  return new Date(dateInput).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric"
  });
}

function buildLinePath(values, width, height, min = 0, max = 100, padding = 14) {
  const innerWidth = width - padding * 2;
  const innerHeight = height - padding * 2;
  if (innerWidth <= 0 || innerHeight <= 0) return "";

  let path = "";
  values.forEach((value, index) => {
    if (!Number.isFinite(value)) return;

    const x = padding + (values.length <= 1 ? innerWidth / 2 : (index * innerWidth) / (values.length - 1));
    const ratio = max === min ? 0 : (value - min) / (max - min);
    const y = padding + (1 - clamp(0, ratio, 1)) * innerHeight;
    path += `${path ? " L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`;
  });

  return path;
}

function buildLinePoints(values, width, height, min = 0, max = 100, padding = 14) {
  const innerWidth = width - padding * 2;
  const innerHeight = height - padding * 2;
  if (innerWidth <= 0 || innerHeight <= 0) return [];

  return values
    .map((value, index) => {
      if (!Number.isFinite(value)) return null;

      const x = padding + (values.length <= 1 ? innerWidth / 2 : (index * innerWidth) / (values.length - 1));
      const ratio = max === min ? 0 : (value - min) / (max - min);
      const y = padding + (1 - clamp(0, ratio, 1)) * innerHeight;
      return { x, y };
    })
    .filter(Boolean);
}

function buildAreaPath(values, width, height, min = 0, max = 100, padding = 14) {
  const points = buildLinePoints(values, width, height, min, max, padding);
  if (points.length === 0) return "";

  const baseY = height - padding;
  return `M ${points[0].x.toFixed(2)} ${baseY.toFixed(2)} L ${points
    .map((point) => `${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    .join(" L ")} L ${points[points.length - 1].x.toFixed(2)} ${baseY.toFixed(2)} Z`;
}

function pickAxisTicks(labels, count = 4) {
  if (!Array.isArray(labels) || labels.length === 0) return [];
  if (labels.length <= count) return labels;

  const indices = [];
  for (let i = 0; i < count; i += 1) {
    indices.push(Math.round((i * (labels.length - 1)) / (count - 1)));
  }

  return [...new Set(indices)].map((index) => labels[index]);
}

export default function HistoryTrendsPage() {
  const navigate = useNavigate();
  const session = getAuthSession();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRange, setSelectedRange] = useState("1w");

  const rangeOptions = [
    { key: "1w", label: "1 Week" },
    { key: "1m", label: "1 Month" }
  ];

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetchDashboardSummary(selectedRange)
      .then((data) => {
        if (active) setDashboard(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedRange]);

  const userName = dashboard?.user?.name || session?.user?.name || "User";
  const trend = Array.isArray(dashboard?.weekly_trend) ? dashboard.weekly_trend : [];
  const historyTrends = dashboard?.history_trends || {};

  const stressValues = useMemo(() => {
    if (Array.isArray(historyTrends.stress) && historyTrends.stress.length > 0) {
      return historyTrends.stress.map((value) => Number(value) || 0);
    }
    return trend.map((row) => Number(row.value) || 0);
  }, [historyTrends, trend]);

  const stressPath = stressValues
    .map((value, index) => {
      const spacing = stressValues.length > 1 ? 468 / (stressValues.length - 1) : 0;
      const x = 26 + index * spacing;
      const y = 150 - value;
      return `${index === 0 ? "M" : "L"}${x},${y}`;
    })
    .join(" ");

  // Stress series uses 0 as no-analysis placeholder for a day.
  // Summary metrics must use only days where analysis actually happened.
  const stressDaysWithAnalysis = stressValues.filter((value) => Number.isFinite(value) && value > 0);
  const averageStress = stressDaysWithAnalysis.length > 0
    ? Math.round(stressDaysWithAnalysis.reduce((sum, value) => sum + value, 0) / stressDaysWithAnalysis.length)
    : null;
  const highestStress = stressDaysWithAnalysis.length > 0 ? Math.max(...stressDaysWithAnalysis) : null;
  const labels = Array.isArray(historyTrends.labels) && historyTrends.labels.length > 0
    ? historyTrends.labels
    : trend.map((row) => row.day_label);

  const rangeText = useMemo(() => {
    if (trend.length > 0 && trend[0]?.day && trend[trend.length - 1]?.day) {
      const start = formatRangeDate(trend[0].day);
      const end = formatRangeDate(trend[trend.length - 1].day);
      return `${start} - ${end}`;
    }

    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 6);
    return `${formatRangeDate(startDate)} - ${formatRangeDate(endDate)}`;
  }, [trend]);

  const moodValues = Array.isArray(historyTrends.mood) ? historyTrends.mood.map(toNullableNumber) : [];
  const sleepValues = Array.isArray(historyTrends.sleep) ? historyTrends.sleep.map(toNullableNumber) : [];
  const supportValues = Array.isArray(historyTrends.support) ? historyTrends.support.map(toNullableNumber) : [];
  const studyValues = Array.isArray(historyTrends.study) ? historyTrends.study.map(toNullableNumber) : [];
  const needsValues = Array.isArray(historyTrends.needs) ? historyTrends.needs.map(toNullableNumber) : [];
  const highStressValues = Array.isArray(historyTrends.high_stress)
    ? historyTrends.high_stress.map((value) => Number(value) || 0)
    : [];

  const highStressDays = highStressValues.length > 0
    ? highStressValues.filter((value) => value > 0).length
    : stressValues.filter((value) => value >= 67).length;

  const sleepAvg = average(sleepValues);
  const supportAvg = average(supportValues);
  const studyAvg = average(studyValues);
  const needsAvg = average(needsValues);
  const axisLabels = labels.length > 0 ? labels : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const moodSleepRows = axisLabels
    .map((label, index) => ({
      label,
      mood: Number.isFinite(moodValues[index]) ? moodValues[index] : null,
      sleep: Number.isFinite(sleepValues[index]) ? sleepValues[index] : null
    }))
    .filter((row) => Number.isFinite(row.mood) || Number.isFinite(row.sleep));

  const moodSleepLabels = moodSleepRows.map((row) => row.label);
  const moodSeries = moodSleepRows.map((row) => row.mood);
  const sleepSeries = moodSleepRows.map((row) => row.sleep);

  const supportRows = axisLabels
    .map((label, index) => ({ label, value: Number.isFinite(supportValues[index]) ? supportValues[index] : null }))
    .filter((row) => Number.isFinite(row.value));
  const studyRows = axisLabels
    .map((label, index) => ({ label, value: Number.isFinite(studyValues[index]) ? studyValues[index] : null }))
    .filter((row) => Number.isFinite(row.value));
  const needsRows = axisLabels
    .map((label, index) => ({ label, value: Number.isFinite(needsValues[index]) ? needsValues[index] : null }))
    .filter((row) => Number.isFinite(row.value));
  const sleepRows = axisLabels
    .map((label, index) => ({ label, value: Number.isFinite(sleepValues[index]) ? sleepValues[index] : null }))
    .filter((row) => Number.isFinite(row.value));

  const moodSleepTicks = pickAxisTicks(moodSleepLabels, 6);

  const lifestyleCharts = [
    {
      key: "sleep",
      title: "Sleep",
      average: sleepAvg,
      values: sleepRows.map((row) => row.value),
      labels: sleepRows.map((row) => row.label)
    },
    {
      key: "support",
      title: "Support",
      average: supportAvg,
      values: supportRows.map((row) => row.value),
      labels: supportRows.map((row) => row.label)
    },
    {
      key: "study",
      title: "Study",
      average: studyAvg,
      values: studyRows.map((row) => row.value),
      labels: studyRows.map((row) => row.label)
    },
    {
      key: "needs",
      title: "Needs",
      average: needsAvg,
      values: needsRows.map((row) => row.value),
      labels: needsRows.map((row) => row.label)
    }
  ];

  const handleLogout = () => {
    clearAuthSession();
    navigate("/", { replace: true });
  };

  return (
    <main className="history-layout">
      <aside className="history-sidebar">
        <div className="history-brand">
          <div className="history-logo">AI</div>
          <div>
            <h2>AI Health Monitor</h2>
            <p>Stress &amp; Wellness System</p>
          </div>
        </div>

        <nav className="history-nav">
          <button type="button" onClick={() => navigate("/dashboard")}>Dashboard</button>
          <button type="button" className="active">History &amp; Trends</button>
          <button type="button">Insights &amp; Reports</button>
          <button type="button">Settings</button>
        </nav>
      </aside>

      <section className="history-main">
        <header className="history-header">
          <div>
            <h1>History &amp; Trends for {userName}</h1>
            <p>View your stress levels and health trends over time</p>
          </div>
          <div className="history-actions">
            <button type="button" className="history-logout" onClick={handleLogout}>Logout</button>
          </div>
        </header>

        <section className="history-toolbar">
          <div className="history-range-buttons">
            {rangeOptions.map((option) => (
              <button
                key={option.key}
                type="button"
                className={selectedRange === option.key ? "active" : ""}
                onClick={() => setSelectedRange(option.key)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="history-toolbar-right">
            <button type="button" className="history-date">{rangeText}</button>
          </div>
        </section>

        {loading ? <p>Loading history...</p> : null}

        <section className="history-grid-top">
          <article className="history-card trend-main">
            <h3>Stress Level Trends</h3>
            <svg viewBox="0 0 520 190" className="history-line-chart" role="img" aria-label="Stress trend chart">
              <path d={stressPath} />
              {stressValues.map((value, index) => {
                const spacing = stressValues.length > 1 ? 468 / (stressValues.length - 1) : 0;
                const x = 26 + index * spacing;
                const y = 150 - value;
                return <circle key={`stress-${index}`} cx={x} cy={y} r="4" />;
              })}
            </svg>
            <div className="history-axis-labels">
              {labels.map((label, index) => (
                <span key={`axis-${index}`}>{label}</span>
              ))}
            </div>
          </article>

          <article className="history-card summary-main">
            <div className="summary-metrics">
              <div>
                <strong>{Number.isFinite(averageStress) ? averageStress : "--"}</strong>
                <span>Average Stress</span>
              </div>
              <div>
                <strong>{Number.isFinite(highestStress) ? highestStress : "--"}</strong>
                <span>Highest Stress</span>
              </div>
              <div>
                <strong>{highStressDays}</strong>
                <span>High Stress Days</span>
              </div>
            </div>
            <h4>High Stress Days</h4>
            <div className="summary-bars" style={{ gridTemplateColumns: `repeat(${Math.max((highStressValues.length > 0 ? highStressValues : stressValues).length, 1)}, 1fr)` }}>
              {(highStressValues.length > 0 ? highStressValues : stressValues).map((value, index) => (
                <div key={`bar-${index}`} className="bar-column">
                  <span style={{ height: `${clamp(12, (Number(value) || 0) * 20, 100)}%` }} />
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="history-grid-bottom">
          <article className="history-card">
            <h3>Mood &amp; Sleep Patterns</h3>
            <p className="mood-subtitle">Mood / Sleep</p>
            <div className="mood-sleep-legend">
              <span><i className="legend-dot mood" />Mood</span>
              <span><i className="legend-dot sleep" />Sleep</span>
            </div>
            <div className="mood-bars-wrap" role="img" aria-label="Mood and sleep grouped bars chart">
              <div className="mood-y-axis">
                {[5, 4, 3, 2].map((tick) => (
                  <span key={`mood-y-${tick}`}>{tick}</span>
                ))}
              </div>
              <div className="mood-bars-grid" style={{ gridTemplateColumns: `repeat(${Math.max(moodSleepLabels.length, 1)}, 1fr)` }}>
                {moodSleepLabels.length === 0 ? <p className="chart-empty">No mood/sleep data for this range.</p> : null}
                {moodSleepLabels.map((label, index) => {
                  const moodValue = moodSeries[index];
                  const sleepValue = sleepSeries[index];
                  return (
                    <div key={`mood-bar-${label}-${index}`} className="mood-bar-pair">
                      <span className="mood-bar mood" style={{ height: `${Number.isFinite(moodValue) ? clamp(10, (moodValue / 5) * 100, 100) : 0}%`, opacity: Number.isFinite(moodValue) ? 1 : 0 }} />
                      <span className="mood-bar sleep" style={{ height: `${Number.isFinite(sleepValue) ? clamp(10, (sleepValue / 5) * 100, 100) : 0}%`, opacity: Number.isFinite(sleepValue) ? 1 : 0 }} />
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="history-axis-labels small axis-spaced">
              {moodSleepTicks.map((label, index) => (
                <span key={`ms-${index}`}>{label}</span>
              ))}
            </div>
          </article>

          <article className="history-card lifestyle-grid-wrap">
            <h3>Lifestyle Scores Overview</h3>
            <div className="lifestyle-mini-grid">
              {lifestyleCharts.map((chart) => {
                const miniPath = buildLinePath(chart.values, 290, 120, 0, 5, 14);
                const miniAreaPath = buildAreaPath(chart.values, 290, 120, 0, 5, 14);
                const miniPoints = buildLinePoints(chart.values, 290, 120, 0, 5, 14);
                const chartAvg = Number.isFinite(chart.average) ? chart.average.toFixed(1) : "--";
                const chartTicks = pickAxisTicks(chart.labels, 4);

                return (
                  <div className="mini-card" key={chart.key}>
                    <div className="mini-card-header">
                      <div>
                        <h4>{chart.title}</h4>
                        <p>Average {chartAvg}</p>
                      </div>
                      <strong>{chartAvg}</strong>
                    </div>
                    <svg viewBox="0 0 290 120" className="mini-line-chart" role="img" aria-label={`${chart.title} trend chart`}>
                      <line x1="14" y1="14" x2="14" y2="108" className="chart-axis" />
                      <line x1="14" y1="108" x2="276" y2="108" className="chart-axis" />
                      <path d={miniAreaPath} className="mini-area" />
                      <path d={miniPath} className="mini-line" />
                      {miniPoints.map((point, index) => (
                        <circle key={`${chart.key}-point-${index}`} cx={point.x} cy={point.y} r="2.6" className="mini-point" />
                      ))}
                    </svg>
                    <div className="mini-axis-labels">
                      {chartTicks.map((label, index) => (
                        <span key={`${chart.key}-tick-${index}`}>{label}</span>
                      ))}
                    </div>
                    {chart.values.length === 0 ? <p className="chart-empty mini">No data in range.</p> : null}
                  </div>
                );
              })}
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}
