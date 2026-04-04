import { Link } from "react-router-dom";

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"
      />
    </svg>
  );
}

function IconHeart() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 21s-7-4.6-9.5-8.7C.7 9 .9 5.9 3.3 4.2c2.1-1.5 4.9-1 6.7.8.7.7 1.2 1.5 2 2.6.8-1.1 1.3-1.9 2-2.6 1.8-1.8 4.6-2.3 6.7-.8 2.4 1.7 2.6 4.8.8 8.1C19 16.4 12 21 12 21z"
      />
    </svg>
  );
}

function IconLock() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2zm-7-2a2 2 0 1 1 4 0v2h-4V7z"
      />
    </svg>
  );
}

function IconArrowRight() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M13.2 5.3a1 1 0 0 1 1.4 0l6.1 6.1a1 1 0 0 1 0 1.4l-6.1 6.1a1 1 0 1 1-1.4-1.4l4.4-4.4H4a1 1 0 1 1 0-2h13.6l-4.4-4.4a1 1 0 0 1 0-1.4z"
      />
    </svg>
  );
}

function IconPlay() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="currentColor" d="M9 7v10l9-5-9-5z" />
    </svg>
  );
}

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

function IconShield() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3zm0 18.9c-3.3-1.4-6-4.9-6-9V6.3L12 4l6 2.3V12c0 4.1-2.7 7.6-6 8.9z"
      />
    </svg>
  );
}

function IconPerson() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z"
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

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-sky-50 to-white pt-24 text-slate-900">
      {/* Hero */}
      <section className="px-6">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-slate-200/70 bg-white/50 shadow-sm backdrop-blur">
          <div className="relative">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:28px_28px]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-100/30 via-sky-100/20 to-white/0" />

            <div className="relative grid items-center gap-10 px-6 py-12 md:px-10 lg:grid-cols-2">
              <div>
                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                  Your Mind Matters.
                  <br />
                  Track it. Understand it.
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  AI-powered posture, voice, and text analysis to monitor stress in real time.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                    <span className="text-emerald-600" aria-hidden="true">
                      <IconCheck />
                    </span>
                    Real-time
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                    <span className="text-indigo-600" aria-hidden="true">
                      <IconHeart />
                    </span>
                    Non-invasive
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                    <span className="text-indigo-600" aria-hidden="true">
                      <IconLock />
                    </span>
                    Private &amp; Secure
                  </span>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    to="/analysis"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 px-7 py-3 text-base font-semibold text-white shadow-sm hover:from-indigo-700 hover:to-indigo-600"
                  >
                    Start Analysis
                    <span aria-hidden="true">
                      <IconArrowRight />
                    </span>
                  </Link>
                  <Link
                    to="/features"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300/80 bg-white/70 px-7 py-3 text-base font-semibold text-slate-700 shadow-sm hover:bg-white"
                  >
                    <span className="text-indigo-600" aria-hidden="true">
                      <IconPlay />
                    </span>
                    Learn More
                  </Link>
                </div>
              </div>

              <div className="relative">
                <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white/60 shadow-sm">
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-100/25 via-sky-100/15 to-white/0" />

                  <div className="relative">
                    <img
                      src="/hero-illustration.png"
                      alt=""
                      className="h-[280px] w-full object-cover sm:h-[340px] lg:h-[380px]"
                      loading="eager"
                      decoding="async"
                    />

                    <div className="absolute left-5 top-5 flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-2xl border border-slate-200/70 bg-white/80 text-indigo-600 shadow-sm">
                        <IconCamera />
                      </span>
                      <span className="grid h-10 w-10 place-items-center rounded-2xl border border-slate-200/70 bg-white/80 text-indigo-600 shadow-sm">
                        <IconMic />
                      </span>
                      <span className="grid h-10 w-10 place-items-center rounded-2xl border border-slate-200/70 bg-white/80 text-indigo-600 shadow-sm">
                        <IconChat />
                      </span>
                    </div>
                  </div>
                </div>
                <div className="pointer-events-none absolute -bottom-8 -right-10 h-40 w-40 rounded-full bg-indigo-200/30 blur-3xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-12" />
    </main>
  );
}
