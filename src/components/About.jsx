import "../styles/About.css";

export default function About() {
  const aboutStats = [
    { label: "Active Members", value: "18k+" },
    { label: "Daily AI Sessions", value: "4.3k" },
    { label: "Privacy Compliance", value: "100%" },
  ];

  return (
    <section className="about">
      {/* HEADER */}
      <div className="about-header">
        <h2>About AI Wellness</h2>
        <p>
          AI Wellness is an intelligent mental health monitoring platform designed
          to detect early signs of stress using advanced AI-driven posture and
          voice analysis. Our system enables proactive mental wellness care
          through non-invasive and ethical technology.
        </p>
      </div>

      <div className="about-hero-grid">
        <article className="about-media-card">
          <img
            src="https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Team discussing wellness and analytics dashboards"
          />
          <div className="about-media-overlay">
            <span>Trusted Monitoring</span>
            <strong>Helping teams check in with confidence</strong>
          </div>
        </article>

        <div className="about-stats-grid">
          {aboutStats.map((stat) => (
            <article className="about-stat" key={stat.label}>
              <p>{stat.label}</p>
              <h3>{stat.value}</h3>
            </article>
          ))}
        </div>
      </div>

      {/* INFO CARDS */}
      <div className="about-cards">
        <div className="about-card">
          <h3>Our Mission</h3>
          <p>
            To empower individuals with real-time insights into their mental
            well-being and encourage preventive care through responsible AI.
          </p>
        </div>

        <div className="about-card">
          <h3>Our Vision</h3>
          <p>
            To build a healthier and more aware society by making mental wellness
            monitoring accessible, accurate, and user-friendly.
          </p>
        </div>

        <div className="about-card">
          <h3>Why AI Wellness</h3>
          <p>
            Traditional mental health monitoring often relies on self-reporting.
            AI Wellness uses posture and voice patterns to provide objective,
            continuous insights without wearable devices.
          </p>
        </div>
      </div>

      {/* HIGHLIGHTS */}
      <div className="about-highlights">
        <div className="highlight">Non-Invasive Monitoring</div>
        <div className="highlight">Real-Time Stress Detection</div>
        <div className="highlight">Privacy and Ethical AI</div>
        <div className="highlight">Preventive Mental Healthcare</div>
      </div>
    </section>
  );
}
