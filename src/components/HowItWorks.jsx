import { Link } from "react-router-dom";

function IconMic() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 14a3 3 0 0 0 3-3V5a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3zm5-3a1 1 0 1 0-2 0 3 3 0 0 1-6 0 1 1 0 1 0-2 0 5 5 0 0 0 4 4.9V19H9a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2h-2v-3.1A5 5 0 0 0 17 11z"
      />
    </svg>
  );
}

function IconCamera() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="currentColor"
        d="M9 4 7.8 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2.8L15 4H9zm3 14a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"
      />
    </svg>
  );
}

function IconPulse() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="currentColor"
        d="M3 13h4l2-8 4 16 2-8h6v-2h-4l-2 8-4-16-2 8H3v2z"
      />
    </svg>
  );
}

function IconChat() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 5h10v2H7V9zm0 4h7v2H7v-2z"
      />
    </svg>
  );
}

export default function HowItWorks() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-sky-50 to-white pt-24 text-slate-900">
      <section className="mx-auto max-w-6xl px-6 py-14">
        <h1 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          How It Works
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-slate-600 sm:text-base">
          Three simple steps to turn posture, voice, and text into clear insights.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">
                <IconCamera />
              </div>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">
                <IconMic />
              </div>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">
                <IconChat />
              </div>
            </div>
            <h2 className="mt-5 text-lg font-semibold text-slate-900">Capture Data</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Record your posture, voice, and text inputs in seconds.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-6 shadow-sm">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
              <IconPulse />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-slate-900">AI Analysis</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Models analyze your signals to estimate stress-related patterns.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-6 shadow-sm">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-50 text-amber-600">
              <IconChat />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-slate-900">Get Insights</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              See simple feedback and next steps you can act on.
            </p>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/analysis"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 px-8 py-3 text-base font-semibold text-white shadow-sm hover:from-indigo-700 hover:to-indigo-600"
          >
            Start Analysis
          </Link>
        </div>
      </section>
    </main>
  );
}
