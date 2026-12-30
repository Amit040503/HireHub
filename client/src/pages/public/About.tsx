
import { Link } from "react-router-dom";
import {
  Target,
  Eye,
  Users,
  Building2,
  Search,
  FileCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

const features = [
  {
    icon: Search,
    title: "Discover Opportunities",
    description:
      "Explore relevant job opportunities based on your skills, interests, and career goals.",
  },
  {
    icon: FileCheck,
    title: "Improve Your Resume",
    description:
      "Get AI-powered resume feedback to identify gaps and improve how you present your experience.",
  },
  {
    icon: Sparkles,
    title: "Smart Job Matching",
    description:
      "Compare your resume with job requirements and understand how well your skills align.",
  },
  {
    icon: Building2,
    title: "Simplify Recruitment",
    description:
      "Help recruiters publish opportunities, manage applications, and discover suitable candidates.",
  },
];

function About() {
  return (
    <>
      <Navbar />

      <main className="bg-slate-50">
        {/* Hero */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 text-center sm:py-24">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              About HireHub
            </span>

            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-blue-950 sm:text-5xl">
              Connecting talent with the right opportunities.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              HireHub is a smart recruitment platform designed to make job
              searching and hiring simpler, more transparent, and more
              effective for everyone.
            </p>

            <Link
              to="/register"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 font-medium text-white transition hover:bg-blue-800"
            >
              Get Started
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Mission and Vision */}
        <section className="mx-auto grid max-w-7xl gap-6 px-6 py-20 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Target size={25} />
            </div>
            <h2 className="text-2xl font-bold text-blue-950">
              Our Mission
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Our mission is to make recruitment more accessible by helping
              job seekers discover meaningful opportunities and enabling
              recruiters to find the right talent efficiently.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Eye size={25} />
            </div>
            <h2 className="text-2xl font-bold text-blue-950">
              Our Vision
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              We envision a hiring ecosystem where technology helps people
              make better career decisions and organizations build stronger
              teams.
            </p>
          </div>
        </section>

        {/* What We Offer */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-semibold text-blue-700">WHAT WE OFFER</p>
              <h2 className="mt-3 text-3xl font-bold text-blue-950 sm:text-4xl">
                Everything you need to move forward
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Useful tools for candidates and recruiters, brought together
                in one platform.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                      <Icon size={22} />
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-blue-950">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Who We Serve */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center">
            <p className="font-semibold text-blue-700">BUILT FOR EVERYONE</p>
            <h2 className="mt-3 text-3xl font-bold text-blue-950">
              One platform, two perspectives
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <Users size={30} className="text-blue-700" />
              <h3 className="mt-5 text-xl font-bold text-blue-950">
                For Job Seekers
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Find opportunities, build your professional profile, manage
                applications, and get practical feedback to improve your
                resume.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Explore job opportunities",
                  "Save jobs and track applications",
                  "Get AI-powered resume feedback",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2 size={17} className="text-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <Building2 size={30} className="text-blue-700" />
              <h3 className="mt-5 text-xl font-bold text-blue-950">
                For Recruiters
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Publish job openings, organize applications, review candidate
                profiles, and use AI-assisted tools to evaluate skill
                alignment.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Create and manage job listings",
                  "Review candidate applications",
                  "Match resumes with job requirements",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2 size={17} className="text-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-blue-950 px-6 py-20 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Your next opportunity starts here.
            </h2>
            <p className="mt-4 leading-7 text-blue-100">
              Create your account and take the next step in your professional
              journey with HireHub.
            </p>
            <Link
              to="/register"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-blue-950 transition hover:bg-blue-50"
            >
              Create Your Account
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer/>
    </>
  );
}

export default About;
