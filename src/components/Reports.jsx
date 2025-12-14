import "../styles/News.css";

export default function News() {
  return (
    <section className="news">
      <div className="news-container">

        {/* HEADER */}
        <div className="news-header">
          <h2>News & Reports</h2>
          <p>
            Stay updated with the latest research, global reports, and AI-driven
            advancements in mental health and wellness monitoring.
          </p>
        </div>

        {/* NEWS GRID */}
        <div className="news-grid">
          <div className="news-card">
            <span className="news-tag">Global Report</span>
            <h3>WHO Report on Workplace Stress</h3>
            <p>
              Highlights the rising impact of workplace stress on mental health
              and the importance of early detection and preventive care.
            </p>
            <span className="news-source">Source: World Health Organization</span>
          </div>

          <div className="news-card">
            <span className="news-tag">AI & Healthcare</span>
            <h3>AI Advancements in Mental Health</h3>
            <p>
              Explores how artificial intelligence is transforming mental health
              assessment, monitoring, and personalized care.
            </p>
            <span className="news-source">Source: HealthTech Research</span>
          </div>

          <div className="news-card">
            <span className="news-tag">Awareness</span>
            <h3>Importance of Early Stress Detection</h3>
            <p>
              Discusses how early identification of stress can prevent burnout,
              anxiety disorders, and long-term health issues.
            </p>
            <span className="news-source">Source: Mental Wellness Journal</span>
          </div>
        </div>

      </div>
    </section>
  );
}
