

import "../styles/Podcasts.css";

export default function Podcasts() {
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

        {/* PODCAST GRID */}
        <div className="podcast-grid">
          <div className="podcast-card">
            <div className="podcast-icon">🎧</div>
            <h3>Stress Management Basics</h3>
            <p>
              Learn practical techniques to identify, manage, and reduce daily
              stress effectively.
            </p>
            <span className="podcast-meta">⏱ 18 min · Expert Talk</span>
          </div>

          <div className="podcast-card">
            <div className="podcast-icon">🎙️</div>
            <h3>AI in Mental Healthcare</h3>
            <p>
              Understand how artificial intelligence is transforming mental
              health monitoring and care.
            </p>
            <span className="podcast-meta">⏱ 22 min · AI & Health</span>
          </div>

          <div className="podcast-card">
            <div className="podcast-icon">🧘</div>
            <h3>Work-Life Balance Tips</h3>
            <p>
              Discover strategies to maintain balance, prevent burnout, and
              improve productivity.
            </p>
            <span className="podcast-meta">⏱ 15 min · Wellness</span>
          </div>
        </div>

      </div>
    </section>
  );
}
