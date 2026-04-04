import { Link } from "react-router-dom";

export default function SuccessStories() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-sky-50 to-white pt-24 text-slate-900">
      <section className="mx-auto max-w-6xl px-6 py-14">
        <h1 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Success Stories
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-slate-600 sm:text-base">
          Real-world outcomes from using posture, voice, and text insights.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-6 shadow-sm">
            <p className="text-sm leading-relaxed text-slate-700">
              “The real-time checks helped me catch stress early and take short breaks before I burned out.”
            </p>
            <div className="mt-5 text-sm font-semibold text-slate-900">Student</div>
            <div className="mt-1 text-sm text-slate-600">Better focus during exams</div>
          </div>

          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-6 shadow-sm">
            <p className="text-sm leading-relaxed text-slate-700">
              “Voice + text feedback made my stress patterns obvious. Now I act on signals instead of guessing.”
            </p>
            <div className="mt-5 text-sm font-semibold text-slate-900">Team Lead</div>
            <div className="mt-1 text-sm text-slate-600">Clearer daily routines</div>
          </div>

          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-6 shadow-sm">
            <p className="text-sm leading-relaxed text-slate-700">
              “The non-invasive posture cues were the biggest win—small adjustments reduced tension fast.”
            </p>
            <div className="mt-5 text-sm font-semibold text-slate-900">Remote Worker</div>
            <div className="mt-1 text-sm text-slate-600">Less tension, more comfort</div>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/analysis"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 px-8 py-3 text-base font-semibold text-white shadow-sm hover:from-indigo-700 hover:to-indigo-600"
          >
            Try It Now
          </Link>
        </div>
      </section>
    </main>
  );
}
