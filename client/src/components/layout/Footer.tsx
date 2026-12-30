
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-900 text-white">
                <BriefcaseBusiness size={20} />
              </div>
              <span className="text-xl font-bold text-slate-900">
                Hire<span className="text-blue-700">Hub</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
              Connecting talented people with meaningful career
              opportunities and helping companies find the right talent.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-semibold text-slate-900">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-500">
              <li>
                <Link to="/" className="hover:text-blue-700">Home</Link>
              </li>
              <li>
                <Link to="/jobs" className="hover:text-blue-700">Find Jobs</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-700">About Us</Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-semibold text-slate-900">Your Account</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-500">
              <li>
                <Link to="/login" className="hover:text-blue-700">Login</Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-blue-700">Create Account</Link>
              </li>
              <li>
                <Link to="/forgot-password" className="hover:text-blue-700">
                  Forgot Password
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-slate-900">Get in Touch</h3>
            <p className="mt-4 text-sm leading-6 text-slate-500">
              Have questions or feedback? We'd love to hear from you.
            </p>

            <a
              href="mailto:support@hirehub.example"
              className="mt-3 inline-flex items-center gap-2 text-sm text-blue-700 hover:text-blue-900"
            >
              <Mail size={16} />
              Contact Support
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} HireHub. All rights reserved.
          </p>

          <p>Built to connect talent with opportunity.</p>
        </div>
      </div>
    </footer>
  );
}
