
import { useEffect, useState } from "react";

import {
  Link,
  NavLink,
  type NavLinkRenderProps,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  Menu,
  X,
  LogOut,
  UserRound,
  ChevronDown,
  Settings,
} from "lucide-react";

import { toast } from "sonner";

import { getMyProfile } from "../../services/profile.service";
import api from "../../services/api";

type UserRole = "job-seeker" | "recruiter" | "admin";

interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
}

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [profileImage, setProfileImage] = useState("");

  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const storedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  let user: User | null = null;

  try {
    user = storedUser ? (JSON.parse(storedUser) as User) : null;
  } catch {
    user = null;
  }

  const isLoggedIn = Boolean(token && user);

  // Build profile photo URL
  const getProfileImageUrl = (imagePath: string) => {
    if (!imagePath) return "";

    if (
      imagePath.startsWith("http://") ||
      imagePath.startsWith("https://")
    ) {
      return imagePath;
    }

    const baseUrl = api.defaults.baseURL;

    if (!baseUrl) return imagePath;

    const serverUrl = baseUrl.replace(/\/api\/?$/, "");

    return `${serverUrl}/${imagePath.replace(/^\/+/, "")}`;
  };

  // Fetch user's profile photo
  useEffect(() => {
    if (!isLoggedIn) {
      setProfileImage("");
      return;
    }

    let active = true;

    const fetchProfilePhoto = async () => {
      try {
        const profile = await getMyProfile();

        if (active) {
          setProfileImage(profile?.profileImage || "");
        }
      } catch (error) {
        console.error("Navbar profile fetch error:", error);
      }
    };

    void fetchProfilePhoto();

    return () => {
      active = false;
    };
  }, [isLoggedIn, location.pathname]);

  // Listen for profile photo updates
  useEffect(() => {
    const handleProfileUpdate = () => {
      void getMyProfile()
        .then((profile) => {
          setProfileImage(profile?.profileImage || "");
        })
        .catch((error) => {
          console.error("Profile refresh error:", error);
        });
    };

    window.addEventListener("profile-updated", handleProfileUpdate);

    return () => {
      window.removeEventListener(
        "profile-updated",
        handleProfileUpdate
      );
    };
  }, []);

  const navLinkClass = ({ isActive }: NavLinkRenderProps) =>
    `text-sm font-semibold transition-colors ${
      isActive
        ? "text-blue-700"
        : "text-slate-600 hover:text-blue-700"
    }`;

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleNavigation = (path: string) => {
    closeMobileMenu();
    setProfileMenuOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setProfileImage("");
    setProfileMenuOpen(false);
    closeMobileMenu();

    toast.success("Logged out successfully.");

    navigate("/", { replace: true });
  };

  const navLinks = [
    { to: "/", label: "Home" },

    ...(user?.role === "job-seeker"
      ? [
          { to: "/jobs", label: "Find Jobs" },
          { to: "/my-applications", label: "My Applications" },
        ]
      : user?.role === "recruiter"
        ? [
            { to: "/recruiter/dashboard", label: "Dashboard" },
            { to: "/jobs", label: "Find Jobs" },
            { to: "/recruiter/jobs", label: "Manage Jobs" },
          ]
        : [
            { to: "/jobs", label: "Find Jobs" },
          ]),

    { to: "/resume-analyzer", label: "AI Resume Analyzer" },
    { to: "/about", label: "About" },
  ];

  // Reusable user avatar
  const UserAvatar = ({ size = "h-10 w-10" }: { size?: string }) => (
    <div
      className={`${size} flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-blue-50`}
    >
      {profileImage ? (
        <img
          src={getProfileImageUrl(profileImage)}
          alt="Profile"
          className="h-full w-full object-cover"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      ) : (
        <UserRound className="text-blue-700" size={20} />
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <nav className="flex w-full items-center justify-between px-5 py-4 sm:px-8 lg:px-12 xl:px-16">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="shrink-0 text-2xl font-bold tracking-tight text-blue-950"
        >
          Hire<span className="text-blue-600">Hub</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={closeMobileMenu}
              className={navLinkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          {isLoggedIn && user ? (
            <div className="relative">

              {/* Profile dropdown trigger */}
              <button
                type="button"
                onClick={() => setProfileMenuOpen((previous) => !previous)}
                aria-expanded={profileMenuOpen}
                aria-label="Open user profile menu"
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-3 transition hover:border-blue-200 hover:bg-blue-50"
              >
                <UserAvatar size="h-9 w-9" />

                <div className="max-w-32 text-left">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {user.fullName}
                  </p>

                  <p className="text-xs capitalize text-slate-500">
                    {user.role.replace("-", " ")}
                  </p>
                </div>

                <ChevronDown
                  size={16}
                  className={`text-slate-500 transition-transform ${
                    profileMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown */}
              {profileMenuOpen && (
                <div className="absolute right-0 top-full mt-3 w-72 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">

                  {/* User information */}
                  <div className="border-b border-slate-100 bg-slate-50 p-4">
                    <div className="flex items-center gap-3">
                      <UserAvatar size="h-12 w-12" />

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {user.fullName}
                        </p>

                        <p className="truncate text-xs text-slate-500">
                          {user.email}
                        </p>

                        <p className="mt-1 text-xs capitalize text-blue-700">
                          {user.role.replace("-", " ")}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Dropdown links */}
                  <div className="p-2">
                    <button
                      type="button"
                      onClick={() => handleNavigation("/profile")}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      <UserRound size={18} />
                      My Profile
                    </button>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-blue-700"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((previous) => !previous)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
        >
          {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-5 shadow-lg md:hidden">
          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={closeMobileMenu}
                className={navLinkClass}
              >
                {link.label}
              </NavLink>
            ))}

            <div className="border-t border-slate-200 pt-4">
              {isLoggedIn && user ? (
                <>
                  {/* Mobile user profile */}
                  <button
                    type="button"
                    onClick={() => handleNavigation("/profile")}
                    className="mb-4 flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-left transition hover:bg-blue-50"
                  >
                    <UserAvatar size="h-12 w-12" />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {user.fullName}
                      </p>

                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>

                      <p className="mt-1 text-xs capitalize text-blue-700">
                        View My Profile
                      </p>
                    </div>

                    <Settings size={18} className="text-slate-400" />
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="rounded-lg border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMobileMenu}
                    className="rounded-lg bg-blue-700 px-4 py-3 text-center text-sm font-semibold text-white"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
