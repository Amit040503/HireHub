
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Eye,
  EyeOff,
  Building2,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

import Navbar from "../../components/layout/Navbar";
import api from "../../services/api";

type AccountType = "job-seeker" | "recruiter";

const Register = () => {
  const navigate = useNavigate();

  const [accountType, setAccountType] =
    useState<AccountType>("job-seeker");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData.fullName.trim().length < 2) {
      toast.error("Please enter your full name.");
      return;
    }

    if (formData.fullName.trim().length > 80) {
      toast.error("Full name cannot exceed 80 characters.");
      return;
    }

    if (formData.password.length < 8) {
      toast.error("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/register", {
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role: accountType,
      });

      if (response.data.success) {
        toast.success("Account created successfully! Please log in.");

        navigate("/login", {
          state: {
            email: formData.email.trim().toLowerCase(),
          },
        });
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const responseData = error.response?.data;

        const message =
          responseData?.issues?.[0]?.message ||
          responseData?.message ||
          "Registration failed. Please try again.";

        toast.error(message);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-12">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid lg:grid-cols-2">

          {/* Left Section */}
          <div className="bg-blue-950 p-8 text-white sm:p-12">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <BriefcaseBusiness size={25} />
            </div>

            <h1 className="mt-8 text-3xl font-bold leading-tight sm:text-4xl">
              Your next career opportunity starts here.
            </h1>

            <p className="mt-5 leading-7 text-blue-100">
              Join HireHub to discover opportunities, improve your resume,
              and connect with the right people.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Discover relevant job opportunities",
                "Get AI-powered resume insights",
                "Track your job applications",
                "Connect with hiring teams",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-blue-300"
                  />
                  <span className="text-sm text-blue-50">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 border-t border-white/15 pt-6">
              <p className="text-sm text-blue-200">
                Already have an account?
              </p>

              <Link
                to="/login"
                className="mt-2 inline-flex items-center gap-2 font-semibold text-white hover:text-blue-200"
              >
                Sign in to HireHub <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          {/* Right Section */}
          <div className="p-8 sm:p-12">
            <div>
              <p className="text-sm font-semibold text-blue-700">
                CREATE YOUR ACCOUNT
              </p>

              <h2 className="mt-2 text-2xl font-bold text-blue-950">
                Get started with HireHub
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Select your account type to continue.
              </p>
            </div>

            {/* Account Type Selection */}
            <div className="mt-7 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAccountType("job-seeker")}
                aria-pressed={accountType === "job-seeker"}
                className={`rounded-xl border p-4 text-left transition ${
                  accountType === "job-seeker"
                    ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <UserRound
                  size={23}
                  className={
                    accountType === "job-seeker"
                      ? "text-blue-700"
                      : "text-slate-500"
                  }
                />

                <p className="mt-3 font-semibold text-blue-950">
                  Job Seeker
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Find your next job
                </p>
              </button>

              <button
                type="button"
                onClick={() => setAccountType("recruiter")}
                aria-pressed={accountType === "recruiter"}
                className={`rounded-xl border p-4 text-left transition ${
                  accountType === "recruiter"
                    ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <Building2
                  size={23}
                  className={
                    accountType === "recruiter"
                      ? "text-blue-700"
                      : "text-slate-500"
                  }
                />

                <p className="mt-3 font-semibold text-blue-950">
                  Recruiter
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Hire great talent
                </p>
              </button>
            </div>

            {/* Selected Role Description */}
            <div className="mt-5 rounded-lg bg-blue-50 p-4">
              <p className="text-sm font-semibold text-blue-950">
                {accountType === "job-seeker"
                  ? "Creating a Job Seeker Account"
                  : "Creating a Recruiter Account"}
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-600">
                {accountType === "job-seeker"
                  ? "Create your account to explore jobs, apply for opportunities, and track your applications."
                  : "Create your recruiter account to publish job opportunities and connect with potential candidates."}
              </p>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">

              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Full Name
                </label>

                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email Address
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 8 characters"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-12 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-700"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Password must contain at least 8 characters.
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  "Creating Account..."
                ) : (
                  <>
                    Create {accountType === "job-seeker" ? "Job Seeker" : "Recruiter"} Account
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text-slate-500">
                By creating an account, you agree to our Terms of Service
                and Privacy Policy.
              </p>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              Already registered?{" "}
              <Link
                to="/login"
                className="font-semibold text-blue-700 hover:text-blue-900"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </main>
    </>
  );
};

export default Register;
