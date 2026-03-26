import "../styles/Dashboard.css";

const trendPoints = [58, 44, 30, 41, 51, 36, 27];

const trendPath = trendPoints
	.map((value, index) => {
		const x = 20 + index * 44;
		const y = 122 - value;
		return `${index === 0 ? "M" : "L"}${x},${y}`;
	})
	.join(" ");

const realtimePoints = [53, 48, 36, 57, 33, 54, 39, 55, 50, 74, 64, 42, 38];

const realtimePath = realtimePoints
	.map((value, index) => {
		const x = 12 + index * 40;
		const y = 128 - value;
		return `${index === 0 ? "M" : "L"}${x},${y}`;
	})
	.join(" ");

export default function UserDashboard() {
	return (
		<main className="dashboard-layout">
			<aside className="dashboard-sidebar">
				<div className="dashboard-brand">
					<div className="dashboard-logo">AI</div>
					<div>
						<h2>AI Health Monitor</h2>
						<p>Stress &amp; Wellness System</p>
					</div>
				</div>

				<nav className="dashboard-nav">
					<button className="active">Dashboard</button>
					<button>Live Monitoring</button>
					<button>History &amp; Trends</button>
					<button>Insights &amp; Reports</button>
					<button>Settings</button>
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

			<section className="dashboard-main">
				<header className="dashboard-header">
					<div>
						<h1>Welcome back, Alex</h1>
						<p>Here&apos;s your stress and health overview for today</p>
					</div>

					<div className="dashboard-actions">
						<button className="ghost-btn">Export Report</button>
						<button className="primary-btn">Start New Analysis</button>
					</div>
				</header>

				<section className="top-grid">
					<article className="panel gauge-panel">
						<h3>Current Stress Level</h3>
						<div className="gauge-wrap">
							<div className="gauge-center">
								<strong>32</strong>
								<span>/100</span>
							</div>
						</div>
						<div className="stress-pill">Low Stress</div>
					</article>

					<article className="panel analysis-panel">
						<h3>Today&apos;s Analysis</h3>
						<div className="analysis-row">
							<div>
								<h4>Body Posture</h4>
								<p>12 sessions analyzed</p>
							</div>
							<span className="level low">Low</span>
						</div>
						<div className="analysis-row">
							<div>
								<h4>Voice Modulation</h4>
								<p>5 recordings analyzed</p>
							</div>
							<span className="level moderate">Moderate</span>
						</div>
						<div className="analysis-row">
							<div>
								<h4>Text Sentiment</h4>
								<p>8 messages analyzed</p>
							</div>
							<span className="level low">Low</span>
						</div>
					</article>

					<article className="panel weekly-panel">
						<div className="weekly-head">
							<h3>Weekly Trend</h3>
							<span>7 Days</span>
						</div>
						<svg viewBox="0 0 320 160" className="trend-chart" role="img" aria-label="Weekly trend">
							<path d={trendPath} />
							{trendPoints.map((value, index) => {
								const x = 20 + index * 44;
								const y = 122 - value;
								return <circle key={x} cx={x} cy={y} r="4" />;
							})}
						</svg>
						<div className="day-row">
							<span>Mon</span>
							<span>Tue</span>
							<span>Wed</span>
							<span>Thu</span>
							<span>Fri</span>
							<span>Sat</span>
							<span>Sun</span>
						</div>
					</article>
				</section>

				<section className="bottom-grid">
					<article className="panel monitoring-panel">
						<h3>Real-time Monitoring</h3>
						<div className="mini-cards">
							<div>
								<h4>Body Posture</h4>
								<p>Good</p>
							</div>
							<div>
								<h4>Voice Analysis</h4>
								<p>Moderate</p>
							</div>
							<div>
								<h4>Text Mood</h4>
								<p>Positive</p>
							</div>
						</div>

						<svg viewBox="0 0 520 170" className="realtime-chart" role="img" aria-label="Realtime chart">
							<path d={realtimePath} />
						</svg>
					</article>

					<article className="panel recommendation-panel">
						<h3>AI Recommendations</h3>
						<div className="recommendation-item">
							<h4>Take a Deep Breath</h4>
							<p>Your voice analysis shows slightly elevated stress.</p>
						</div>
						<div className="recommendation-item">
							<h4>Posture Check</h4>
							<p>We noticed slouched posture for 26 minutes today.</p>
						</div>
						<div className="recommendation-item">
							<h4>Positive Activity</h4>
							<p>Stress is low now, ideal time for a short walk.</p>
						</div>
					</article>
				</section>
			</section>
		</main>
	);
}
