
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  ArrowRight,
  Sparkles,
  BriefcaseBusiness,
} from "lucide-react";

function Hero() {
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (keyword.trim()) {
      params.set("search", keyword.trim());
    }

    if (location.trim()) {
      params.set("location", location.trim());
    }

    navigate(`/jobs?${params.toString()}`);
  };

  const handlePopularSearch = (term: string) => {
    navigate(`/jobs?search=${encodeURIComponent(term)}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-indigo-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-6xl text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
          <Sparkles size={16} />
          Your career journey starts here
        </div>

        {/* Heading */}
        <h1 className="mx-auto mt-8 max-w-5xl text-4xl font-extrabold leading-tight tracking-tight text-blue-950 sm:text-5xl md:text-6xl lg:text-7xl">
          Find work that
          <span className="block text-blue-600">
            moves you forward.
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          Discover opportunities, connect with growing companies, and
          take the next step in your professional journey with HireHub.
        </p>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="mx-auto mt-12 flex max-w-5xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-blue-950/5 md:flex-row md:items-center"
        >
          {/* Keyword */}
          <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-4 py-3 transition focus-within:bg-slate-50">
            <Search className="shrink-0 text-blue-600" size={22} />

            <div className="min-w-0 flex-1 text-left">
              <label
                htmlFor="hero-keyword"
                className="mb-1 block text-xs font-semibold text-slate-500"
              >
                WHAT
              </label>

              <input
                id="hero-keyword"
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Job title, company or keyword"
                className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="hidden h-12 w-px bg-slate-200 md:block" />

          {/* Location */}
          <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-4 py-3 transition focus-within:bg-slate-50">
            <MapPin className="shrink-0 text-blue-600" size={22} />

            <div className="min-w-0 flex-1 text-left">
              <label
                htmlFor="hero-location"
                className="mb-1 block text-xs font-semibold text-slate-500"
              >
                WHERE
              </label>

              <input
                id="hero-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or remote"
                className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-8 py-4 font-semibold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800"
          >
            <Search size={19} />
            Search Jobs
          </button>
        </form>

        {/* Popular Searches */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="font-medium text-slate-500">
            Popular searches:
          </span>

          {["React Developer", "Frontend", "MERN Stack", "Internship"].map(
            (term) => (
              <button
                key={term}
                type="button"
                onClick={() => handlePopularSearch(term)}
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                {term}
              </button>
            )
          )}
        </div>

        {/* Supporting Feature */}
        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-slate-500">
          <BriefcaseBusiness size={17} className="text-blue-600" />
          <span>Find opportunities that match your skills and ambitions.</span>
          <ArrowRight size={15} />
        </div>
      </div>
    </section>
  );
}

export default Hero;
