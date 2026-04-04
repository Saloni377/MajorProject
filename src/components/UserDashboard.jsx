import { useEffect, useMemo, useState } from "react";
import "../styles/Dashboard.css";
import { useNavigate } from "react-router-dom";
import {
	clearAuthSession,
	fetchDashboardSummary,
	getAuthSession,
	saveStressInputs,
	submitStressFeatures
} from "../services/authService";
import { createEmptyStressInputs, stressInputSchema } from "../constants/stressInputSchema";

const weekdayOrder = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const realtimePoints = [53, 48, 36, 57, 33, 54, 39, 55, 50, 74, 64, 42, 38];

const realtimePath = realtimePoints
	.map((value, index) => {
		const x = 12 + index * 40;
		const y = 128 - value;
		return `${index === 0 ? "M" : "L"}${x},${y}`;
	})
	.join(" ");

function classifyStressLevel(score) {
	if (typeof score !== "number") return "Unavailable";
	if (score < 34) return "Low";
	if (score < 67) return "Moderate";
	return "High";
}

function getLevelClass(label) {
	const normalized = String(label || "").toLowerCase();
	if (normalized.includes("low")) return "low";
	if (normalized.includes("high")) return "moderate";
	return "moderate";
}

function getMoodFromStressScore(score) {
	if (!Number.isFinite(score)) return null;
	if (score >= 80) return 1;
	if (score >= 60) return 2;
	if (score >= 40) return 3;
	if (score >= 20) return 4;
	return 5;
}

function splitRecommendationPoints(text) {
	return String(text || "")
		.split(/\bOption\s*\d+:\s*/i)
		.map((part) => part.trim())
		.filter(Boolean)
		.map((part) => part.replace(/[.;]\s*$/, ""));
}

export default function UserDashboard() {
	const navigate = useNavigate();
	const session = getAuthSession();
	const [dashboard, setDashboard] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [stressModalOpen, setStressModalOpen] = useState(false);
	const [stressInputs, setStressInputs] = useState(createEmptyStressInputs());
	const [stressSubmitting, setStressSubmitting] = useState(false);
	const [stressRunResult, setStressRunResult] = useState(null);
	const [stressRunError, setStressRunError] = useState("");

	useEffect(() => {
		let active = true;

		const loadDashboard = async () => {
			setLoading(true);
			setError("");

			try {
				const data = await fetchDashboardSummary();
				if (!active) return;
				setDashboard(data);
				setStressInputs(data?.today_stress_inputs || createEmptyStressInputs());
			} catch (loadError) {
				if (!active) return;
				setError(loadError.message || "Failed to load dashboard data");
			} finally {
				if (active) setLoading(false);
			}
		};

		loadDashboard();

		const handleFocus = () => {
			loadDashboard();
		};

		window.addEventListener("focus", handleFocus);

		return () => {
			active = false;
			window.removeEventListener("focus", handleFocus);
		};
	}, []);

	const userName = dashboard?.user?.name || session?.user?.name || "User";
	const currentStress =
		typeof dashboard?.current_stress === "number" ? dashboard.current_stress : null;
	const stressLabel = classifyStressLevel(currentStress);

	const trendRows = useMemo(() => {
		const rows = Array.isArray(dashboard?.weekly_trend) ? dashboard.weekly_trend : [];
		if (rows.length > 0) {
			return rows.map((row) => ({
				dayLabel: row.day_label || new Date(row.day).toLocaleDateString("en-US", { weekday: "short" }),
				value: Number(row.value) || 0
			}));
		}

		return weekdayOrder.map((day) => ({ dayLabel: day, value: 0 }));
	}, [dashboard]);

	const trendPoints = useMemo(() => trendRows.map((row) => row.value), [trendRows]);

	const trendPath = trendPoints
		.map((value, index) => {
			const x = 20 + index * 44;
			const y = 122 - value;
			return `${index === 0 ? "M" : "L"}${x},${y}`;
		})
		.join(" ");

	const totalAnalysesToday =
		Number(dashboard?.today?.stress || 0) +
		Number(dashboard?.today?.sentiment || 0) +
		Number(dashboard?.today?.voice || 0);
	const hasCompletedAnalysis = totalAnalysesToday > 0;
	const hasVoiceToday = Number(dashboard?.today?.voice || 0) > 0;
	const hasSentimentToday = Number(dashboard?.today?.sentiment || 0) > 0;

	const recommendationItems = useMemo(() => {
		if (!hasCompletedAnalysis) {
			return [];
		}

		const items = Array.isArray(dashboard?.ai_recommendations?.items)
			? dashboard.ai_recommendations.items
			: [];

		if (items.length > 0) {
			return items;
		}

		return [
			{
				title: "Take a Deep Breath",
				body:
					typeof currentStress === "number" && currentStress >= 67
						? "Your stress appears elevated. Try a 2-minute breathing reset."
						: "Stress appears manageable. Keep your current rhythm."
			},
			{
				title: "Posture Check",
				body: "Posture model data will appear here after posture integration."
			},
			{
				title: "Positive Activity",
				body: dashboard?.latest?.sentiment?.predicted_sentiment
					? `Latest text mood: ${dashboard.latest.sentiment.predicted_sentiment}. Consider a short recovery break.`
					: "Add a text check-in in analysis to get a mood-aware recommendation."
			}
		];
	}, [dashboard, currentStress, hasCompletedAnalysis]);

	const voiceStatusLabel = hasVoiceToday
		? (dashboard?.latest?.voice?.predicted_label || "No data")
		: "Pending";
	const sentimentStatusLabel = hasSentimentToday
		? (dashboard?.latest?.sentiment?.predicted_sentiment || "No data")
		: "Pending";

	const handleLogout = () => {
		clearAuthSession();
		navigate("/", { replace: true });
	};

	const handleRetry = () => {
		setLoading(true);
		setError("");
		fetchDashboardSummary()
			.then((data) => {
				setDashboard(data);
				setStressInputs(data?.today_stress_inputs || createEmptyStressInputs());
			})
			.catch((loadError) => setError(loadError.message || "Failed to load dashboard data"))
			.finally(() => setLoading(false));
	};

	const updateStressInput = (fieldKey, value) => {
		setStressInputs((current) => ({
			...current,
			[fieldKey]: value
		}));
	};

	const buildStressPayload = () =>
		stressInputSchema.map((field) => {
			const rawValue = stressInputs[field.key];

			if (rawValue === "" || rawValue === null || rawValue === undefined) {
				throw new Error(`${field.label} is required.`);
			}

			const value = Number(rawValue);

			if (!Number.isFinite(value)) {
				throw new Error(`${field.label} must be a valid number.`);
			}

			if (typeof field.min === "number" && value < field.min) {
				throw new Error(`${field.label} must be at least ${field.min}.`);
			}

			if (typeof field.max === "number" && value > field.max) {
				throw new Error(`${field.label} must be at most ${field.max}.`);
			}

			return value;
		});

	const handleRunStressModel = async () => {
		setStressSubmitting(true);
		setStressRunError("");

		try {
			const features = buildStressPayload();

			const result = await submitStressFeatures({
				user_id: session?.user?.id || 1,
				inputs: stressInputs,
				features
			});

			setStressRunResult(result);
			setStressInputs(result?.submitted_inputs || stressInputs);
			setStressModalOpen(false);
			const refreshed = await fetchDashboardSummary();
			setDashboard(refreshed);
			setStressInputs(refreshed?.today_stress_inputs || createEmptyStressInputs());
		} catch (runError) {
			setStressRunError(runError.message || "Failed to run stress model");
		} finally {
			setStressSubmitting(false);
		}
	};

	const handleSaveStressForm = async () => {
		setStressSubmitting(true);
		setStressRunError("");

		try {
			const features = buildStressPayload();

			const result = await saveStressInputs({
				user_id: session?.user?.id || 1,
				inputs: stressInputs,
				features
			});

			setStressRunResult((current) => ({
				...current,
				submitted_inputs: result?.submitted_inputs || stressInputs
			}));
			setStressInputs(result?.submitted_inputs || stressInputs);
			setStressModalOpen(false);

			const refreshed = await fetchDashboardSummary();
			setDashboard(refreshed);
			setStressInputs(refreshed?.today_stress_inputs || createEmptyStressInputs());
		} catch (saveError) {
			setStressRunError(saveError.message || "Failed to save stress form values");
		} finally {
			setStressSubmitting(false);
		}
	};

	const submittedInputs = dashboard?.today_stress_inputs || stressRunResult?.submitted_inputs || null;
	const activeInputs = submittedInputs;

	const stressScore = typeof currentStress === "number"
		? currentStress
		: (stressRunResult?.stress_level === 2 ? 90 : stressRunResult?.stress_level === 1 ? 60 : stressRunResult?.stress_level === 0 ? 30 : null);
	const safeStressScore = Math.max(0, Math.min(100, Number(stressScore) || 0));
	const moodValue = getMoodFromStressScore(stressScore);

	const lifestyleRows = [
		{ label: "Sleep", value: activeInputs?.sleep_quality ?? "--", unit: "/5" },
		{ label: "Study", value: activeInputs?.study_load ?? "--", unit: "/5" },
		{ label: "Support", value: activeInputs?.social_support ?? "--", unit: "/5" },
		{ label: "Needs", value: activeInputs?.basic_needs ?? "--", unit: "/5" }
	];

	const physicalRows = [
		{ label: "Exercise", value: activeInputs?.extracurricular_activities ?? "--", unit: "/5" },
		{ label: "Pressure", value: activeInputs?.blood_pressure ?? "--", unit: "/5" },
		{ label: "Headache", value: activeInputs?.headache ?? "--", unit: "/5" },
		{ label: "Breathing", value: activeInputs?.breathing_problem ?? "--", unit: "/5" }
	];

	return (
		<main className="dashboard-layout">
			<aside className="dashboard-sidebar history-sidebar">
				<div className="dashboard-brand">
					<div className="dashboard-logo">AI</div>
					<div>
						<h2>AI Health Monitor</h2>
						<p>Stress &amp; Wellness System</p>
					</div>
				</div>

				<nav className="dashboard-nav history-nav">
					<button className="active">Dashboard</button>
					<button type="button" onClick={() => navigate("/history-trends")}>History &amp; Trends</button>
					<button>Insights &amp; Reports</button>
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

			<section className="dashboard-main">
				<header className="dashboard-header">
					<div>
						<h1>Welcome back, {userName}</h1>
						<p>Here&apos;s your stress and health overview for today</p>
					</div>

					<div className="dashboard-actions">
						<button type="button" className="dashboard-secondary-btn" onClick={handleLogout}>Log Off</button>
						<button
							type="button"
							className="dashboard-primary-btn"
							onClick={() => navigate("/analysis")}
						>
							Start Analysis
						</button>
					</div>
				</header>

				{loading && <p>Loading dashboard data...</p>}
				{error && (
					<div>
						<p>{error}</p>
						<button type="button" className="primary-btn" onClick={handleRetry}>Retry</button>
					</div>
				)}

				<section className="top-grid">
					<article className="panel gauge-panel">
						<h3>Current Stress Level</h3>
						<div className="gauge-wrap">
							<div className="gauge-center">
								<strong>{currentStress ?? "--"}</strong>
								<span>/100</span>
							</div>
						</div>
						<div className="stress-pill">{stressLabel} Stress</div>
					</article>

					<article className="panel analysis-panel">
						<h3>Today&apos;s Analysis</h3>
						<div className="analysis-row">
							<div>
								<h4>Body Posture</h4>
								<p>Model pending integration</p>
							</div>
							<span className="level moderate">Pending</span>
						</div>
						<div className="analysis-row">
							<div>
								<h4>Voice Modulation</h4>
								<p>{dashboard?.today?.voice ?? 0} today, {dashboard?.totals?.voice ?? 0} total</p>
							</div>
							<span className={`level ${hasVoiceToday ? getLevelClass(voiceStatusLabel) : "moderate"}`}>
								{voiceStatusLabel}
							</span>
						</div>
						<div className="analysis-row">
							<div>
								<h4>Text Sentiment</h4>
								<p>{dashboard?.today?.sentiment ?? 0} today, {dashboard?.totals?.sentiment ?? 0} total</p>
							</div>
							<span className={`level ${hasSentimentToday ? getLevelClass(sentimentStatusLabel) : "moderate"}`}>
								{sentimentStatusLabel}
							</span>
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
							{trendRows.map((row, index) => (
								<span key={`${row.dayLabel}-${index}`}>{row.dayLabel}</span>
							))}
						</div>
					</article>
				</section>

				<section className="bottom-grid">
					<article className="panel monitoring-panel stress-model-panel">
						<div className="panel-head">
							<h3>Daily Check-In</h3>
							<p>Check in with your daily habits and mood.</p>
						</div>

						<div className="checkin-card-block">
							<h4>Lifestyle</h4>
							<div className="checkin-mini-grid">
								{lifestyleRows.map((row) => (
									<div className="checkin-mini-item" key={row.label}>
										<span>{row.label}</span>
										<strong>{row.value} {row.unit}</strong>
									</div>
								))}
							</div>
						</div>

						<div className="checkin-duo-grid">
							<div className="checkin-card-block">
								<h4>Physical</h4>
								<div className="checkin-mini-grid single-col">
									{physicalRows.map((row) => (
										<div className="checkin-mini-item" key={row.label}>
											<span>{row.label}</span>
											<strong>{row.value} {row.unit}</strong>
										</div>
									))}
								</div>
							</div>

							<div className="checkin-card-block mood-block">
								<h4>Mood</h4>
								<div className="mood-line">
									<span>Mood</span>
									<input type="range" min="0" max="5" value={Number.isFinite(moodValue) ? moodValue : 0} readOnly />
									<strong>{Number.isFinite(moodValue) ? moodValue : "--"}</strong>
								</div>
							</div>
						</div>

						<div className="stress-summary-strip">
							<div className="stress-summary-head">
								<p>Stress Level: <strong>{submittedInputs ? (stressRunResult?.stress_label || stressLabel) : "--"}</strong></p>
								<span>Score: {submittedInputs ? safeStressScore : "--"} / 100</span>
							</div>
							<div className="stress-score-track">
								<span style={{ width: `${safeStressScore}%` }} />
							</div>
						</div>

						<button
							type="button"
							className="run-btn analysis-submit"
							onClick={() => {
								setStressRunError("");
								setStressModalOpen(true);
							}}
						>
							Open Stress Form
						</button>

					{stressRunError && <p className="input-error">{stressRunError}</p>}

					<div className="stress-action-row">
						<button
							type="button"
							className="run-btn analysis-submit"
							onClick={() => setStressModalOpen(true)}
						>
							Edit Inputs
						</button>
						<button
							type="button"
							className="run-btn analysis-submit"
							onClick={handleRunStressModel}
							disabled={stressSubmitting}
						>
							{stressSubmitting ? "Running Analysis..." : "Analyze My Day"}
						</button>
					</div>
					</article>

					{hasCompletedAnalysis && (
						<article className="panel recommendation-panel">
							<h3>AI Recommendations</h3>
							{recommendationItems.map((item, index) => (
								<div className="recommendation-item" key={`${item.title}-${index}`}>
									<div className="recommendation-item-head">
										<span className="recommendation-tag">Recommendation {index + 1}</span>
										<h4>{item.title}</h4>
									</div>
									{Array.isArray(item.points) && item.points.length > 0 ? (
										<ul className="recommendation-points">
											{item.points.map((point, pointIndex) => (
												<li key={`${item.title}-point-${pointIndex}`}>{point}</li>
											))}
										</ul>
									) : splitRecommendationPoints(item.body).length > 1 ? (
										<ul className="recommendation-points">
											{splitRecommendationPoints(item.body).map((point, pointIndex) => (
												<li key={`${item.title}-legacy-point-${pointIndex}`}>{point}</li>
											))}
										</ul>
									) : (
										<p>{item.body}</p>
									)}
								</div>
							))}
						</article>
					)}
				</section>

				{stressModalOpen && (
					<div className="stress-modal-overlay" role="presentation" onMouseDown={() => setStressModalOpen(false)}>
						<div className="stress-modal" role="dialog" aria-modal="true" aria-label="Stress Check-In Form" onMouseDown={(event) => event.stopPropagation()}>
							<div className="stress-modal-header">
								<div>
									<h3>Stress Check-In Form</h3>
									<p>Fill in all 20 fields. Submission is stored in the backend database.</p>
								</div>
								<button type="button" className="stress-modal-close" onClick={() => setStressModalOpen(false)}>Close</button>
							</div>

							<form className="stress-form" onSubmit={(event) => {
								event.preventDefault();
								handleSaveStressForm();
							}}>
								<div className="stress-field-grid">
									{stressInputSchema.map((field) => (
										<label className="stress-field-card" key={field.key} htmlFor={field.key}>
											<span className="stress-field-label">{field.label}</span>
											<input
												id={field.key}
												type="number"
												inputMode="decimal"
												min={field.min}
												max={field.max}
												step={field.step}
												required
												placeholder={field.placeholder}
												value={stressInputs[field.key]}
												onChange={(event) => updateStressInput(field.key, event.target.value)}
											/>
											<small>{field.description}</small>
										</label>
									))}
								</div>

								<div className="stress-helper-grid">
									<div>
										<h4>How it works</h4>
										<p>Values are validated, then converted into the exact 20-feature model order.</p>
									</div>
									<div>
										<h4>Model order</h4>
										<p>Anxiety, self esteem, mental health history, depression, headache, blood pressure, and more.</p>
									</div>
									<div>
										<h4>Output</h4>
										<p>Save inputs first, then click Analyze My Day on the dashboard to get stress level.</p>
									</div>
								</div>

								<button
									type="submit"
									className="run-btn analysis-submit"
									disabled={stressSubmitting}
								>
									{stressSubmitting ? "Saving Values..." : "Save Values"}
								</button>
							</form>
						</div>
					</div>
				)}
			</section>
		</main>
	);
}
