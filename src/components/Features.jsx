import "../styles/Features.css";

export default function Features() {
  const featureStats = [
    { label: "Signal Accuracy", value: "94%" },
    { label: "Avg Processing Time", value: "1.4s" },
    { label: "Models Deployed", value: "6" },
  ];

  return (
    <section className="features">
      <div className="features-container">
        {/* HEADER */}
        <div className="features-header">
          <h2>Key Features</h2>
          <p>
            Our AI-powered system continuously analyzes posture and voice patterns
            to provide real-time insights into mental wellness in a secure and
            non-invasive manner.
          </p>
        </div>

        <div className="features-showcase">
          <article className="features-image-card">
            <img
              src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="AI model metrics displayed on an analytics workspace"
            />
            <div className="features-image-overlay">
              <span>Feature Snapshot</span>
              <strong>Real-time multi-signal intelligence</strong>
            </div>
          </article>

          <div className="features-stats-grid">
            {featureStats.map((stat) => (
              <article className="feature-stat" key={stat.label}>
                <p>{stat.label}</p>
                <h3>{stat.value}</h3>
              </article>
            ))}
          </div>
        </div>

        {/* GRID */}
        <div className="feature-grid">
          <div className="feature-card">
            <h3>AI Posture Analysis</h3>
            <p>
              Uses computer vision to detect posture patterns associated with
              stress, fatigue, and discomfort.
            </p>
          </div>

          <div className="feature-card">
            <h3>Voice Stress Detection</h3>
            <p>
              Analyzes tone, pitch, and speech variations to identify emotional
              stress indicators.
            </p>
          </div>

          <div className="feature-card">
            <h3>Real-Time Monitoring</h3>
            <p>
              Continuously processes data and provides instant feedback on mental
              wellness levels.
            </p>
          </div>

          <div className="feature-card">
            <h3>Secure and Private</h3>
            <p>
              Ensures data protection through encryption and ethical AI practices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
