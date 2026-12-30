
import { Link } from "react-router-dom";
import { ArrowLeft, BriefcaseBusiness, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-800">
          <BriefcaseBusiness size={30} />
        </div>

        <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
          Error 404
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Page not found
        </h1>

        <p className="mt-4 leading-7 text-slate-500">
          Sorry, the page you're looking for doesn't exist or may have been
          moved. Let's help you get back on track.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <Link
            to="/jobs"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <Search size={17} />
            Explore Jobs
          </Link>
        </div>
      </div>
    </main>
  );
}
