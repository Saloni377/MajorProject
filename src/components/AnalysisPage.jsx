import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getAuthSession } from "../services/authService";
import "../styles/Analysis.css";

const BACKEND_PREFIX = import.meta.env.DEV ? "http://localhost:5000/api" : "/api";

export default function AnalysisPage() {
  const session = getAuthSession();
  const activeUserId = session?.user?.id || 1;
  const [textInput, setTextInput] = useState("Feeling focused but slightly stressed due to tasks.");
  const [voiceStatus, setVoiceStatus] = useState({ percent: 15, label: "Pending", score: null, error: "" });
  const [textStatus, setTextStatus] = useState({ percent: 15, label: "Pending", score: null, error: "" });
  const [postureStatus, setPostureStatus] = useState("Camera not started");
  const [voiceRecorderStatus, setVoiceRecorderStatus] = useState("No voice recording yet");
  const [voiceClipUrl, setVoiceClipUrl] = useState("");
  const [voiceAnalyzing, setVoiceAnalyzing] = useState(false);
  const [textAnalyzing, setTextAnalyzing] = useState(false);
  const [isRequestingMic, setIsRequestingMic] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const videoRef = useRef(null);
  const mediaRef = useRef(null);
  const recorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const voiceClipBlobRef = useRef(null);

  useEffect(() => {
    return () => {
      if (mediaRef.current) {
        mediaRef.current.getTracks().forEach((track) => track.stop());
      }

      if (voiceClipUrl) {
        URL.revokeObjectURL(voiceClipUrl);
      }

      if (mediaRef.current) {
        mediaRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [voiceClipUrl]);

  const encodeWav = (samples, sampleRate) => {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);

    const writeString = (offset, text) => {
      for (let index = 0; index < text.length; index += 1) {
        view.setUint8(offset + index, text.charCodeAt(index));
      }
    };

    let offset = 0;
    writeString(offset, "RIFF");
    offset += 4;
    view.setUint32(offset, 36 + samples.length * 2, true);
    offset += 4;
    writeString(offset, "WAVE");
    offset += 4;
    writeString(offset, "fmt ");
    offset += 4;
    view.setUint32(offset, 16, true);
    offset += 4;
    view.setUint16(offset, 1, true);
    offset += 2;
    view.setUint16(offset, 1, true);
    offset += 2;
    view.setUint32(offset, sampleRate, true);
    offset += 4;
    view.setUint32(offset, sampleRate * 2, true);
    offset += 4;
    view.setUint16(offset, 2, true);
    offset += 2;
    view.setUint16(offset, 16, true);
    offset += 2;
    writeString(offset, "data");
    offset += 4;
    view.setUint32(offset, samples.length * 2, true);
    offset += 4;

    const volume = 0x7fff;
    for (let index = 0; index < samples.length; index += 1) {
      const sample = Math.max(-1, Math.min(1, samples[index]));
      view.setInt16(offset, sample < 0 ? sample * volume : sample * volume, true);
      offset += 2;
    }

    return new Blob([view], { type: "audio/wav" });
  };

  const startCamera = async () => {
    setCameraError("");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      mediaRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setPostureStatus("Camera ready");
    } catch (_error) {
      setPostureStatus("Camera blocked");
      setCameraError("Camera permission is required for future posture model integration.");
    }
  };

  const startVoiceRecording = async () => {
    setIsRequestingMic(true);
    setIsRecording(false);
    setVoiceRecorderStatus("Requesting microphone permission...");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setIsRequestingMic(false);
      mediaRef.current = stream;
      audioChunksRef.current = [];

      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        const webmBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const playbackUrl = URL.createObjectURL(webmBlob);

        setVoiceClipUrl((prev) => {
          if (prev) {
            URL.revokeObjectURL(prev);
          }
          return playbackUrl;
        });

        try {
          const audioContext = new (window.AudioContext || window.webkitAudioContext)();
          const arrayBuffer = await webmBlob.arrayBuffer();
          const decodedBuffer = await audioContext.decodeAudioData(arrayBuffer.slice(0));

          const wavBlob = encodeWav(decodedBuffer.getChannelData(0), decodedBuffer.sampleRate);
          voiceClipBlobRef.current = wavBlob;
          setVoiceRecorderStatus("Voice recording saved and ready for analysis");

          await audioContext.close();
        } catch (_error) {
          voiceClipBlobRef.current = null;
          setVoiceRecorderStatus("Recording captured, but WAV conversion failed. Please record again.");
        }

        if (mediaRef.current) {
          mediaRef.current.getTracks().forEach((track) => track.stop());
          mediaRef.current = null;
        }

        recorderRef.current = null;
      };

      recorder.start();
      setIsRecording(true);
      setVoiceRecorderStatus("Recording voice... click stop when finished");
    } catch (_error) {
      setIsRequestingMic(false);
      setIsRecording(false);
      setVoiceRecorderStatus("Microphone permission blocked");
    }
  };

  const stopVoiceRecording = () => {
    if (recorderRef.current && recorderRef.current.state === "recording") {
      recorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const analyzeVoice = async () => {
    setVoiceAnalyzing(true);
    setVoiceStatus({ percent: 35, label: "Running", score: null, error: "" });

    try {
      if (!voiceClipBlobRef.current) {
        setVoiceStatus({ percent: 100, label: "Unavailable", score: null, error: "Record voice again before analysis" });
        return;
      }

      const formData = new FormData();
      formData.append("audio", voiceClipBlobRef.current, "voice-recording.wav");
      formData.append("user_id", String(activeUserId));

      const response = await fetch(`${BACKEND_PREFIX}/voice/analyze`, {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Voice analysis request failed");
      }

      const data = await response.json();
      const score = typeof data.voice_score === "number" ? data.voice_score : null;

      setVoiceStatus({
        percent: score ?? 100,
        label: data.voice_label || "Unavailable",
        score,
        error: ""
      });
      setVoiceRecorderStatus("Voice analyzed and stored in backend");
    } catch (_error) {
      setVoiceStatus({ percent: 100, label: "Unavailable", score: null, error: "Voice model failed" });
    } finally {
      setVoiceAnalyzing(false);
    }
  };

  const analyzeText = async () => {
    setTextAnalyzing(true);
    setTextStatus({ percent: 35, label: "Running", score: null, error: "" });

    try {
      const response = await fetch(`${BACKEND_PREFIX}/sentiment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: activeUserId, journal_text: textInput })
      });

      if (!response.ok) {
        throw new Error("Text model request failed");
      }

      const data = await response.json();
      const score = typeof data.confidence_score === "number"
        ? Math.round(data.confidence_score * 100)
        : null;

      setTextStatus({
        percent: score ?? 100,
        label: data.sentiment || "Unavailable",
        score,
        error: ""
      });
    } catch (_error) {
      setTextStatus({ percent: 100, label: "Unavailable", score: null, error: "Text model failed" });
    } finally {
      setTextAnalyzing(false);
    }
  };

  return (
    <main className="analysis-layout">
      <section className="analysis-main">
        <header className="analysis-header">
          <div>
            <h1>Hold tight, Alex</h1>
            <p>Running live AI analysis with available ml-api models.</p>
          </div>
          <div className="analysis-right-controls">
            <div className="analysis-meta">
              <span>Apr 24, 2025</span>
              <span>10:35 AM</span>
            </div>
            <Link to="/dashboard" className="close-link">Close Analysis</Link>
          </div>
        </header>

        <section className="summary-row">
          <article className="summary-card violet">
            <div className="summary-icon camera-icon">◧</div>
            <div>
              <h3>Body Posture Analysis</h3>
              <p>Start camera when you want posture monitoring.</p>
            </div>
            <strong>{postureStatus}</strong>
          </article>

          <article className="summary-card green">
            <div className="summary-icon voice-icon">◉</div>
            <div>
              <h3>Voice Modulation Analysis</h3>
              <p>
                {voiceAnalyzing
                  ? "Analyzing speech patterns..."
                  : "Click Analyze Voice to start."}
              </p>
            </div>
            {voiceAnalyzing ? (
              <>
                <strong>Loading...</strong>
                <div className="progress-track">
                  <div style={{ width: "60%" }} />
                </div>
              </>
            ) : (
              <strong>
                {typeof voiceStatus.score === "number"
                  ? `${voiceStatus.label} (${voiceStatus.score})`
                  : voiceStatus.label}
              </strong>
            )}
          </article>

          <article className="summary-card orange">
            <div className="summary-icon text-icon">▭</div>
            <div>
              <h3>Text Sentiment Analysis</h3>
              <p>
                {textAnalyzing
                  ? "Analyzing typed text..."
                  : "Click Submit after writing text."}
              </p>
            </div>
            {textAnalyzing ? (
              <>
                <strong>Loading...</strong>
                <div className="progress-track">
                  <div style={{ width: "60%" }} />
                </div>
              </>
            ) : (
              <strong>
                {typeof textStatus.score === "number"
                  ? `${textStatus.label} (${textStatus.score})`
                  : textStatus.label}
              </strong>
            )}
          </article>
        </section>

        <section className="analysis-grid">
          <article className="analysis-panel panel-camera">
            <div className="panel-head">
              <h3>Body Posture Analysis</h3>
              <p>Camera is enabled now so posture model can plug in later.</p>
            </div>

            <div className="camera-shell">
              <div className="camera-status-row">
                <span className="camera-status-label">◔</span>
                <strong>{postureStatus}</strong>
              </div>
              <video className="camera-view" ref={videoRef} autoPlay muted playsInline />
              <div className="camera-row footer-row">
                <button className="camera-btn" type="button" onClick={startCamera}>Start Camera</button>
                <span>{postureStatus}</span>
              </div>
            </div>

            <div className="mini-note">
              <span>◌</span>
              <p>Live video retained for later posture analysis.</p>
            </div>
            {cameraError && <p className="input-error">{cameraError}</p>}
          </article>

          <article className="analysis-panel panel-voice">
            <div className="panel-head">
              <h3>Voice Modulation Analysis</h3>
              <p>Record and submit a sample of your voice to assess stress level.</p>
            </div>

            <div className="voice-status-pill">
              <span>♪</span>
              <strong>
                {isRecording
                  ? "Recording..."
                  : isRequestingMic
                    ? "Waiting for microphone access..."
                    : "Waiting for voice input"}
              </strong>
            </div>

            <div className="voice-graphic" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="camera-row button-row">
              <button className="camera-btn" type="button" onClick={startVoiceRecording}>Start Recording</button>
              <button className="camera-btn stop-btn" type="button" onClick={stopVoiceRecording}>Stop Recording</button>
            </div>

            <p className="record-status">{voiceRecorderStatus}</p>
            {voiceClipUrl && <audio className="voice-player" controls src={voiceClipUrl} />}

            <div className="panel-foot-copy">
              <h4>Voice Modulation Analysis</h4>
              <p>Record and submit a sample of your voice to assess stress level.</p>
            </div>

            <button className="run-btn analysis-submit" type="button" onClick={analyzeVoice} disabled={voiceAnalyzing}>
              {voiceAnalyzing ? "Analyzing Voice..." : "Analyze Voice"}
            </button>

            <div className="analysis-status-line">
              <span>{voiceStatus.label}</span>
              {typeof voiceStatus.score === "number" ? <strong>{voiceStatus.score}</strong> : null}
            </div>
          </article>

          <article className="analysis-panel panel-text">
            <div className="panel-head">
              <h3>Text Sentiment Analysis</h3>
              <p>Write a text sample to evaluate your mood and stress.</p>
            </div>

            <div className="text-entry-row">
              <input
                value={textInput}
                onChange={(event) => setTextInput(event.target.value)}
                placeholder="Write your thoughts..."
              />
              <button className="submit-chip" type="button" onClick={analyzeText} disabled={textAnalyzing}>
                {textAnalyzing ? "Analyzing..." : "Submit ›"}
              </button>
            </div>

            <div className="text-output-box" />

            <div className="panel-foot-copy">
              <h4>Text Sentiment Analysis</h4>
              <p>Write a text sample to evaluate your mood and stress.</p>
            </div>

            <div className="analysis-status-line">
              <span>{textStatus.label}</span>
              {typeof textStatus.score === "number" ? <strong>{textStatus.score}</strong> : null}
            </div>
          </article>
        </section>

      </section>
    </main>
  );
}
