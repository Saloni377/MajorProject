import "../styles/Home.css";
export default function Home() {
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

          <div className="home-buttons">
            <button className="primary">Get Started</button>
            <button className="secondary">Learn More</button>
          </div>
        </div>

        {/* RIGHT VISUAL DASHBOARD */}
        <div className="home-dashboard">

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
