
import { useState, useEffect } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react";
import { toast } from "sonner";
import type { AxiosError } from "axios";

import Navbar from "../../components/layout/Navbar";
import api from "../../services/api";

interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    role: "job-seeker" | "recruiter" | "admin";
  };
}

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const registeredEmail = location.state?.email || "";

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: registeredEmail,
    password: "",
  });

  useEffect(() => {
    if (registeredEmail) {
      setFormData((prev) => ({
        ...prev,
        email: registeredEmail,
      }));
    }
  }, [registeredEmail]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post<LoginResponse>("/auth/login", {
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      const data = response.data;

      if (!data.success || !data.token || !data.user) {
        toast.error(data.message || "Login failed.");
        return;
      }

      // Clear previous login data
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");

      // Store login according to Remember Me
      const storage = rememberMe ? localStorage : sessionStorage;

      storage.setItem("token", data.token);
      storage.setItem("user", JSON.stringify(data.user));

      toast.success(`Welcome back, ${data.user.fullName}!`);

      // Redirect according to account role
      switch (data.user.role) {
        case "job-seeker":
          navigate("/my-applications", { replace: true });
          break;

        case "recruiter":
          navigate("/", { replace: true });
          break;

        case "admin":
          navigate("/", { replace: true });
          break;

        default:
          toast.error("Invalid account role.");
          break;
      }
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;

      toast.error(
        err.response?.data?.message ||
          "Unable to login. Please try again."
      );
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
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <BriefcaseBusiness size={25} />
            </div>

            <h1 className="mt-8 text-3xl font-bold leading-tight sm:text-4xl">
              Welcome back to HireHub.
            </h1>

            <p className="mt-5 leading-7 text-blue-100">
              Your next career opportunity or perfect candidate could be
              just one step away.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Discover opportunities that match your skills",
                "Manage your applications in one place",
                "Get useful AI-powered resume insights",
                "Connect with the right talent",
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
                New to HireHub?
              </p>

              <Link
                to="/register"
                className="mt-2 inline-flex items-center gap-2 font-semibold text-white hover:text-blue-200"
              >
                Create an account <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <div>
              <p className="text-sm font-semibold text-blue-700">
                ACCOUNT LOGIN
              </p>

              <h2 className="mt-2 text-3xl font-bold text-blue-950">
                Sign in to your account
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                Enter your details to access your HireHub account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-9 space-y-6">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-sm font-medium text-blue-700 hover:text-blue-900"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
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
              </div>

              {/* Remember Me */}
              <div className="flex items-center gap-2">
                <input
                  id="rememberMe"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 accent-blue-700"
                />

                <label
                  htmlFor="rememberMe"
                  className="text-sm text-slate-600"
                >
                  Remember me
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  "Signing in..."
                ) : (
                  <>
                    Sign In <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-blue-700 hover:text-blue-900"
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

export default Login;
