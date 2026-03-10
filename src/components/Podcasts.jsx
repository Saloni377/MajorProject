

import "../styles/Podcasts.css";

export default function Podcasts() {
  const podcastStats = [
    { label: "Episodes Published", value: "142" },
    { label: "Avg Listen Time", value: "19m" },
    { label: "Weekly Audience", value: "31k" },
  ];

  return (
    <section className="podcasts">
      <div className="podcasts-container">

        {/* HEADER */}
        <div className="podcasts-header">
          <h2>Wellness Podcasts</h2>
          <p>
            Listen to expert-led discussions on mental health, stress management,
            and the role of AI in improving overall well-being.
          </p>
        </div>

        <div className="podcasts-showcase">
          <article className="podcasts-image-card">
            <img
              src="https://images.pexels.com/photos/7586657/pexels-photo-7586657.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Microphone and headphones prepared for wellness podcast recording"
            />
            <div className="podcasts-image-overlay">
              <span>Audio Insights</span>
              <strong>Curated expert voices every week</strong>
            </div>
          </article>

          <div className="podcasts-stats-grid">
            {podcastStats.map((stat) => (
              <article className="podcast-stat" key={stat.label}>
                <p>{stat.label}</p>
                <h3>{stat.value}</h3>
              </article>
            ))}
          </div>
        </div>

        {/* PODCAST GRID */}
        <div className="podcast-grid">
          <div className="podcast-card">
            <div className="podcast-icon">01</div>
            <h3>Stress Management Basics</h3>
            <p>
              Learn practical techniques to identify, manage, and reduce daily
              stress effectively.
            </p>
            <span className="podcast-meta">18 min | Expert Talk</span>
          </div>

          <div className="podcast-card">
            <div className="podcast-icon">02</div>
            <h3>AI in Mental Healthcare</h3>
            <p>
              Understand how artificial intelligence is transforming mental
              health monitoring and care.
            </p>
            <span className="podcast-meta">22 min | AI and Health</span>
          </div>

          <div className="podcast-card">
            <div className="podcast-icon">03</div>
            <h3>Work-Life Balance Tips</h3>
            <p>
              Discover strategies to maintain balance, prevent burnout, and
              improve productivity.
            </p>
            <span className="podcast-meta">15 min | Wellness</span>
          </div>
        </div>

      </div>
    </section>
  );
}
