import { useMemo, useState } from "react";
import { predictStress } from "../services/mlService";
import { getModelById, modelRegistry, resolveModelEndpoint } from "../services/modelRegistry";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const [features, setFeatures] = useState({
    postureScore: 72,
    voiceStress: 48,
    fatigueLevel: 43,
    sleepHours: 6.5,
    heartRate: 78,
  });
  const [prediction, setPrediction] = useState(null);
  const [selectedModelId, setSelectedModelId] = useState(modelRegistry[0].id);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const selectedModel = getModelById(selectedModelId);

  const riskSummary = useMemo(() => {
    if (!prediction) {
      return "Run the model to generate your latest risk profile.";
    }

    if (prediction.level === "High") {
      return "Elevated risk detected. Immediate break and intervention are recommended.";
    }

    if (prediction.level === "Moderate") {
      return "Moderate risk observed. Monitor trends and schedule recovery sessions.";
    }

    return "Low risk profile. Maintain current routine and continue regular check-ins.";
  }, [prediction]);

  const updateFeature = (event) => {
    const { name, value } = event.target;
    setFeatures((current) => ({
      ...current,
      [name]: Number(value),
    }));
  };

  const runInference = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    const result = await predictStress(features, selectedModelId);
    setPrediction(result);
    setHistory((current) => [
      {
        timestamp: new Date().toLocaleString(),
        model: result.modelName,
        level: result.level,
        confidence: Math.round(result.confidence * 100),
        score: Math.round(result.riskScore),
      },
      ...current,
    ].slice(0, 6));
    setIsLoading(false);
  };

  return (
    <section className="dashboard">
      <div className="dashboard-container">
        <header className="dashboard-header">
          <div>
            <p className="dashboard-kicker">ML Control Center</p>
            <h1>Live Stress Inference Dashboard</h1>
          </div>
          <span className="dashboard-model-chip">
            Endpoint: {selectedModel.type === "local" ? "local runtime" : resolveModelEndpoint(selectedModel)}
          </span>
        </header>

        <div className="dashboard-grid">
          <article className="dashboard-panel">
            <h2>Feature Inputs</h2>
            <form className="ml-form" onSubmit={runInference}>
              <label>
                Select Model
                <select
                  name="selectedModel"
                  value={selectedModelId}
                  onChange={(event) => setSelectedModelId(event.target.value)}
                >
                  {modelRegistry.map((model) => (
                    <option key={model.id} value={model.id}>
                      {model.name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Posture Score ({features.postureScore})
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  name="postureScore"
                  value={features.postureScore}
                  onChange={updateFeature}
                />
              </label>

              <label>
                Voice Stress ({features.voiceStress})
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  name="voiceStress"
                  value={features.voiceStress}
                  onChange={updateFeature}
                />
              </label>

              <label>
                Fatigue Level ({features.fatigueLevel})
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  name="fatigueLevel"
                  value={features.fatigueLevel}
                  onChange={updateFeature}
                />
              </label>

              <label>
                Sleep Hours ({features.sleepHours})
                <input
                  type="number"
                  min="0"
                  max="12"
                  step="0.5"
                  name="sleepHours"
                  value={features.sleepHours}
                  onChange={updateFeature}
                />
              </label>

              <label>
                Resting Heart Rate ({features.heartRate})
                <input
                  type="number"
                  min="45"
                  max="140"
                  step="1"
                  name="heartRate"
                  value={features.heartRate}
                  onChange={updateFeature}
                />
              </label>

              <button className="dashboard-action" type="submit" disabled={isLoading}>
                {isLoading ? "Running Inference..." : "Run Prediction"}
              </button>
            </form>
          </article>

          <article className="dashboard-panel">
            <h2>Model Output</h2>
            <div className="prediction-card">
              <p className="prediction-title">Predicted Risk Level</p>
              <p className={`prediction-level level-${prediction?.level?.toLowerCase() || "idle"}`}>
                {prediction?.level || "Not Evaluated"}
              </p>

              <div className="prediction-metrics">
                <div>
                  <span>Risk Score</span>
                  <strong>{prediction ? `${Math.round(prediction.riskScore)}%` : "-"}</strong>
                </div>
                <div>
                  <span>Confidence</span>
                  <strong>{prediction ? `${Math.round(prediction.confidence * 100)}%` : "-"}</strong>
                </div>
                <div>
                  <span>Model</span>
                  <strong>{prediction?.modelName || "Waiting"}</strong>
                </div>
              </div>

              <p className="dashboard-note">{riskSummary}</p>
            </div>
          </article>

          <article className="dashboard-panel history-panel">
            <h2>Inference History</h2>
            {history.length === 0 ? (
              <p className="dashboard-note">No runs yet. Submit feature inputs to store recent predictions.</p>
            ) : (
              <ul className="history-list">
                {history.map((item) => (
                  <li key={item.timestamp}>
                    <span>{item.timestamp}</span>
                    <strong>{item.level}</strong>
                    <em>{item.model} | Score {item.score}% | Conf {item.confidence}%</em>
                  </li>
                ))}
              </ul>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
