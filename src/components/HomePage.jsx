import "../styles/Home.css";
export default function Home() {
  const quickStats = [
    { label: "Users Tracking Daily", value: "12.4k" },
    { label: "Stress Events Detected", value: "89%" },
    { label: "Weekly Mood Uplift", value: "+31%" },
  ];

  return (
    <section className="home">
      <div className="home-container">

        {/* LEFT CONTENT */}
        <div className="home-content">
          <h1>AI-Powered Mental Wellness Tracking</h1>
          <p>
            Monitor stress using AI-based posture and voice analysis —
            non-invasive, real-time, and privacy-focused.
          </p>

          <div className="quick-stats">
            {quickStats.map((item) => (
              <article className="quick-stat" key={item.label}>
                <p>{item.label}</p>
                <h3>{item.value}</h3>
              </article>
            ))}
          </div>

          <div className="home-buttons">
            <button className="primary">Get Started</button>
            <button className="secondary">Learn More</button>
          </div>
        </div>

        {/* RIGHT VISUAL DASHBOARD */}
        <div className="home-dashboard">
          <article className="insight-card">
            <img
              src="https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Person reviewing mental wellness analytics on a laptop"
            />
            <div className="insight-overlay">
              <span>Live AI Session</span>
              <strong>24 active check-ins</strong>
            </div>
          </article>

          {/* Stress Score Circle */}
          <div className="stress-card">
            <h3>Current Stress Level</h3>
            <div className="stress-circle">
              <span>62%</span>
            </div>
            <p className="stress-label">Moderate Stress</p>
          </div>

          {/* Indicators */}
          <div className="indicator-card">
            <h3>AI Indicators</h3>

            <div className="indicator">
              <span>Posture Analysis</span>
              <div className="bar">
                <div className="fill posture"></div>
              </div>
            </div>

            <div className="indicator">
              <span>Voice Analysis</span>
              <div className="bar">
                <div className="fill voice"></div>
              </div>
            </div>

            <div className="indicator">
              <span>Mental Fatigue</span>
              <div className="bar">
                <div className="fill fatigue"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
