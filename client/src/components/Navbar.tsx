import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { assetUrl, setAuthToken } from "@/lib/api";
import {
  Home,
  Info,
  MessageSquare,
  Mail,
  ShieldCheck,
  Moon,
  Share2,
  LogIn,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
  BookOpen,
  Award,
  User as UserIcon,
  Bell,
  ChevronDown,
  Compass,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

interface NavUser {
  id: string;
  name: string;
  email: string;
  role: "STUDENT" | "ADMIN";
}

export function Navbar() {
  const [user, setUser] = useState<NavUser | null>(() => {
    try {
      const raw = sessionStorage.getItem("vinix_auth_user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [open, setOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [enrolledCount, setEnrolledCount] = useState<number>(0);
  const [certCount, setCertCount] = useState<number>(0);
  const { pathname, search } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setOpen(false);
    setProfileMenuOpen(false);
    setNotifOpen(false);

    try {
      const cachedRaw = sessionStorage.getItem("vinix_auth_user");
      const checkedAt = Number(sessionStorage.getItem("vinix_auth_checked_at") || 0);
      if (cachedRaw && Date.now() - checkedAt < 60_000) {
        setUser(JSON.parse(cachedRaw));
        return;
      }
    } catch {
      // Fall through to live /api/auth/me check
    }

    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        const u = d.user || null;
        setUser(u);
        try {
          sessionStorage.setItem("vinix_auth_checked_at", String(Date.now()));
          if (u) sessionStorage.setItem("vinix_auth_user", JSON.stringify(u));
          else sessionStorage.removeItem("vinix_auth_user");
        } catch {
          // Ignore storage quota issues
        }
      })
      .catch(() => setUser(null));
  }, [pathname, search]);

  useEffect(() => {
    if (!user) return;
    try {
      const cached = sessionStorage.getItem("vinix_dashboard_cache_v3");
      if (cached) {
        const parsed = JSON.parse(cached);
        setEnrolledCount(parsed.enrolledCourses?.length ?? 0);
        setCertCount(parsed.certificates?.length ?? 0);
      }
    } catch {
      // Ignore cache read error
    }
  }, [user, pathname, search]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setAuthToken(null);
    setUser(null);
    setProfileMenuOpen(false);
    try {
      sessionStorage.removeItem("vinix_auth_user");
      sessionStorage.removeItem("vinix_auth_checked_at");
      sessionStorage.removeItem("vinix_dashboard_cache_v2");
      sessionStorage.removeItem("vinix_dashboard_cache_v3");
      sessionStorage.removeItem("vinix_courses_cache_v2");
      sessionStorage.removeItem("vinix_admin_overview_v1");
    } catch {
      // Ignore storage clear errors
    }
    navigate("/");
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "VINIX Technology",
          text: "Check out VINIX Technology Online Learning Platform!",
          url: window.location.href,
        });
      } catch {
        // user cancelled share
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  if (
    pathname.startsWith("/admin") ||
    (pathname.startsWith("/certificates/") && pathname !== "/certificates/verify")
  ) {
    return null;
  }

  // Show ONLY the Student Navbar whenever a STUDENT is logged in, or when viewing student workspace routes
  const showStudentNavbar =
    Boolean(user) &&
    (user?.role === "STUDENT" ||
      pathname.startsWith("/dashboard") ||
      pathname.startsWith("/learn") ||
      pathname.startsWith("/exam"));

  const activeTab = new URLSearchParams(search).get("tab") || "overview";

  if (showStudentNavbar && user) {
    const firstName = user.name.trim().split(/\s+/)[0] || "Student";
    const initial = firstName.charAt(0).toUpperCase();

    const studentNavItems = [
      {
        to: "/",
        label: "Home",
        icon: Home,
        active: pathname === "/",
      },
      {
        to: "/dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
        active: pathname === "/dashboard" && activeTab === "overview",
      },
      {
        to: "/dashboard?tab=courses",
        label: "My Courses",
        icon: BookOpen,
        active:
          (pathname === "/dashboard" && activeTab === "courses") ||
          pathname.startsWith("/learn") ||
          pathname.startsWith("/exam"),
      },
      {
        to: "/courses",
        label: "Browse Courses",
        icon: Compass,
        active: pathname.startsWith("/courses"),
      },
      {
        to: "/dashboard?tab=certificates",
        label: "Certificates",
        icon: Award,
        active:
          (pathname === "/dashboard" && activeTab === "certificates") ||
          pathname.startsWith("/certificates/verify"),
      },
      {
        to: "/dashboard?tab=profile",
        label: "Profile",
        icon: UserIcon,
        active: pathname === "/dashboard" && activeTab === "profile",
      },
      {
        to: "/reviews",
        label: "Reviews",
        icon: MessageSquare,
        active: pathname.startsWith("/reviews"),
      },
    ];

    const notificationsCount = enrolledCount > 0 ? 1 + certCount : 1;

    return (
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200/80 shadow-[0_2px_12px_rgba(15,23,42,0.04)] py-2.5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center shrink-0">
            <img
              src={assetUrl("/images/vinix-logo.png")}
              alt="VINIX"
              className="h-9 w-auto object-contain hover:opacity-95 transition"
            />
          </Link>

          {/* Student Center Nav */}
          <nav className="hidden xl:flex items-center gap-1.5">
            {studentNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    item.active
                      ? "bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-sm shadow-red-600/25"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      item.active ? "text-white" : "text-slate-400"
                    }`}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Student Controls */}
          <div className="hidden md:flex items-center gap-2.5 relative">
            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  setProfileMenuOpen(false);
                }}
                className="relative w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 transition cursor-pointer"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-red-600 text-white text-[10px] font-extrabold flex items-center justify-center shadow">
                  {notificationsCount}
                </span>
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-slate-200 shadow-xl p-3.5 z-50 space-y-2.5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
                      Learning Updates
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-red-600">
                      Live
                    </span>
                  </div>
                  {enrolledCount > 0 ? (
                    <div className="flex items-start gap-2.5 text-xs text-slate-700 bg-slate-50 rounded-xl p-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-slate-900">
                          {enrolledCount} Active Course{enrolledCount > 1 ? "s" : ""}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Continue your next unlocked lesson or topic quiz from My Courses.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-2.5 text-xs text-slate-700 bg-rose-50/70 rounded-xl p-2.5">
                      <Sparkles className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-slate-900">Ready to Enroll</p>
                        <p className="text-[11px] text-slate-600">
                          Explore 14 interactive technology courses to start learning today.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Share button */}
            <button
              type="button"
              onClick={handleShare}
              className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 transition cursor-pointer"
              title="Share VINIX"
            >
              <Share2 className="w-4 h-4" />
            </button>

            {/* User Profile Pill Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen(!profileMenuOpen);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-slate-200 bg-white hover:border-rose-200 transition cursor-pointer"
              >
                <span className="w-7 h-7 rounded-full bg-gradient-to-br from-red-600 to-rose-600 text-white text-xs font-black flex items-center justify-center">
                  {initial}
                </span>
                <span className="text-xs font-bold text-slate-800 lowercase">
                  {firstName}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-slate-200 shadow-xl py-2 z-50 text-xs">
                  <div className="px-4 py-2.5 border-b border-slate-100">
                    <p className="font-black text-slate-900 truncate">{user.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                  </div>
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-2 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50 hover:text-red-600"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    Student Dashboard
                  </Link>
                  <Link
                    to="/dashboard?tab=profile"
                    className="flex items-center gap-2 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50 hover:text-red-600"
                  >
                    <UserIcon className="w-3.5 h-3.5" />
                    My Profile & ID Card
                  </Link>
                  <Link
                    to="/certificates/verify"
                    className="flex items-center gap-2 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50 hover:text-red-600"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verify Certificate
                  </Link>
                  {user.role === "ADMIN" && (
                    <Link
                      to="/admin"
                      className="flex items-center gap-2 px-4 py-2 font-semibold text-indigo-700 hover:bg-indigo-50"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5" />
                      Admin Panel
                    </Link>
                  )}
                  <div className="border-t border-slate-100 mt-1 pt-1">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 font-bold text-red-600 hover:bg-rose-50 text-left cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="xl:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Toggle Student Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-slate-800" />}
          </button>
        </div>

        {/* Full-Screen Mobile Drawer Overlay (Covers full viewport cleanly at any scroll position) */}
        {open && (
          <div className="xl:hidden fixed inset-0 z-[100] bg-white flex flex-col overflow-y-auto overscroll-contain">
            {/* Pinned Drawer Top Bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-100 shrink-0 bg-white">
              <Link to="/dashboard" onClick={() => setOpen(false)} className="flex items-center shrink-0">
                <img
                  src={assetUrl("/images/vinix-logo.png")}
                  alt="VINIX"
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="Close Student Menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-between px-4 py-4">
              <div className="space-y-3.5">
              {/* Student Header Card */}
              <div className="rounded-2xl bg-rose-50/70 border border-rose-100 p-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-rose-600 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                    {initial}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-slate-900 truncate">{user.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleShare}
                  title="Share VINIX"
                  className="w-9 h-9 rounded-full bg-white border border-slate-100 shadow-xs flex items-center justify-center text-slate-600 shrink-0 cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3 px-1">
                <span className="h-px flex-1 bg-slate-200/80" />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                  Navigation
                </span>
                <span className="h-px flex-1 bg-slate-200/80" />
              </div>

              <div className="space-y-1">
                {studentNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={`relative flex items-center gap-3 px-3 py-2 rounded-2xl text-sm transition ${
                        item.active
                          ? "bg-rose-50/90 text-red-600 font-bold"
                          : "text-slate-700 hover:bg-slate-50 font-semibold"
                      }`}
                    >
                      {item.active && (
                        <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-red-600" />
                      )}
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          item.active
                            ? "bg-red-600 text-white shadow-sm shadow-red-600/25"
                            : "bg-slate-50 border border-slate-100 text-slate-500"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}

                <Link
                  to="/certificates/verify"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-2xl text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <span className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <span>Verify Certificate</span>
                </Link>

                {user.role === "ADMIN" && (
                  <Link
                    to="/admin"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 rounded-2xl text-sm font-bold text-indigo-700 bg-indigo-50/60 hover:bg-indigo-50"
                  >
                    <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                      <LayoutDashboard className="w-4 h-4" />
                    </span>
                    <span>Admin Panel</span>
                  </Link>
                )}
              </div>
            </div>

            <div className="pt-4 space-y-3">
              <div className="flex items-center gap-3 px-1">
                <span className="h-px flex-1 bg-slate-200/80" />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                  Account
                </span>
                <span className="h-px flex-1 bg-slate-200/80" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Link
                  to={user.role === "ADMIN" ? "/admin" : "/dashboard"}
                  onClick={() => setOpen(false)}
                  className="py-2.5 px-4 rounded-full bg-white border border-slate-200 shadow-xs text-center text-xs font-extrabold text-slate-800"
                >
                  {user.role === "ADMIN" ? "Admin Panel" : "Dashboard"}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="py-2.5 px-4 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white text-xs font-extrabold shadow-md shadow-red-600/20 cursor-pointer"
                >
                  Logout
                </button>
              </div>

              <p className="text-center text-[11px] font-medium text-slate-400">
                &copy; {new Date().getFullYear()} VINIX Technology.
              </p>
            </div>
            </div>
          </div>
        )}
      </header>
    );
  }

  const navLinks = [
    { to: "/", label: "Home", icon: Home },
    { to: "/courses", label: "Courses", icon: BookOpen },
    { to: "/about", label: "About", icon: Info },
    { to: "/reviews", label: "Reviews", icon: MessageSquare },
    { to: "/contact", label: "Contact", icon: Mail },
    { to: "/certificates/verify", label: "Verify", icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.03)] py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center shrink-0">
          <img
            src={assetUrl("/images/vinix-logo.png")}
            alt="VINIX"
            className="h-9 w-auto object-contain hover:opacity-95 transition"
          />
        </Link>

        <nav className="hidden lg:flex items-center space-x-7">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`inline-flex items-center gap-1.5 text-sm font-medium transition ${
                  isActive ? "text-red-500 font-semibold" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-red-500" : "text-slate-400"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {user && (
            <Link
              to={user.role === "ADMIN" ? "/admin" : "/dashboard"}
              className={`inline-flex items-center gap-1.5 text-sm font-medium transition ${
                pathname.startsWith("/dashboard") || pathname.startsWith("/admin")
                  ? "text-red-500 font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-slate-400" />
              <span>{user.role === "ADMIN" ? "Admin" : "Dashboard"}</span>
            </Link>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition cursor-pointer"
            title="Toggle theme"
          >
            <Moon className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-purple-200 text-slate-700 bg-purple-50/50 hover:bg-purple-50 text-xs font-semibold transition cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-slate-600" />
            <span>Share</span>
          </button>

          {user ? (
            <div className="flex items-center gap-2.5 pl-1">
              <Link
                to={user.role === "ADMIN" ? "/admin" : "/dashboard"}
                className="text-xs font-semibold text-slate-700 hover:text-red-600 px-2 py-1"
              >
                {user.name.split(" ")[0]}
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-red-600 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 pl-1">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-red-600 transition"
              >
                <LogIn className="w-4 h-4 text-slate-500" />
                <span>Login</span>
              </Link>
              <Link
                to="/register"
                className="px-5 py-2 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-sm font-semibold shadow-sm shadow-red-500/20 transition"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            className="md:hidden w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 transition cursor-pointer"
            title="Toggle theme"
          >
            <Moon className="w-3.5 h-3.5" />
          </button>
          {user ? (
            <Link
              to={user.role === "ADMIN" ? "/admin" : "/dashboard"}
              className="md:hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white text-xs font-bold shadow-sm shadow-red-500/20"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>{user.role === "ADMIN" ? "Admin" : "Dashboard"}</span>
            </Link>
          ) : (
            <Link
              to="/login"
              className="md:hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-xs font-bold shadow-sm shadow-red-500/25 whitespace-nowrap"
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span>Login / Register</span>
            </Link>
          )}
          <button
            onClick={() => setOpen(!open)}
            className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-slate-800" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden fixed inset-0 z-[100] bg-white flex flex-col overflow-y-auto overscroll-contain">
          {/* Pinned Drawer Top Bar */}
          <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-100 shrink-0 bg-white">
            <Link to="/" onClick={() => setOpen(false)} className="flex items-center shrink-0">
              <img
                src={assetUrl("/images/vinix-logo.png")}
                alt="VINIX"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="md:hidden w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 cursor-pointer"
                title="Toggle theme"
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
              {user ? (
                <Link
                  to={user.role === "ADMIN" ? "/admin" : "/dashboard"}
                  onClick={() => setOpen(false)}
                  className="md:hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white text-xs font-bold shadow-sm shadow-red-500/20"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>{user.role === "ADMIN" ? "Admin" : "Dashboard"}</span>
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="md:hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white text-xs font-bold shadow-sm shadow-red-500/25 whitespace-nowrap"
                >
                  <UserIcon className="w-3.5 h-3.5" />
                  <span>Login / Register</span>
                </Link>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="Close Menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between px-4 py-4">
            <div className="space-y-3.5">
            {/* Guest / User Profile Card Matching Reference */}
            <div className="rounded-2xl bg-rose-50/65 border border-rose-100/90 p-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-full bg-red-600 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                  {user ? user.name.charAt(0).toUpperCase() : "V"}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-slate-900 truncate">
                    {user ? user.name : "Guest"}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {user ? user.email : "Login to access features"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleShare}
                title="Share VINIX"
                className="w-9 h-9 rounded-full bg-white border border-slate-100 shadow-xs flex items-center justify-center text-slate-600 shrink-0 cursor-pointer"
              >
                <Moon className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3 px-1">
              <span className="h-px flex-1 bg-slate-200/80" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                Navigation
              </span>
              <span className="h-px flex-1 bg-slate-200/80" />
            </div>

            <div className="space-y-1">
              {navLinks.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={`relative flex items-center gap-3 px-3 py-2 rounded-2xl text-sm transition ${
                      isActive
                        ? "bg-rose-50/90 text-red-600 font-bold"
                        : "text-slate-700 hover:bg-slate-50 font-semibold"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-red-600" />
                    )}
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        isActive
                          ? "bg-red-600 text-white shadow-sm shadow-red-600/25"
                          : "bg-slate-50 border border-slate-100 text-slate-500"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              {user && (
                <Link
                  to={user.role === "ADMIN" ? "/admin" : "/dashboard"}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-2xl text-sm font-bold text-red-600 bg-rose-50/70 hover:bg-rose-50"
                >
                  <span className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
                    <LayoutDashboard className="w-4 h-4" />
                  </span>
                  <span>{user.role === "ADMIN" ? "Admin Dashboard" : "Student Dashboard"}</span>
                </Link>
              )}
            </div>
          </div>

          <div className="pt-4 space-y-3">
            <div className="flex items-center gap-3 px-1">
              <span className="h-px flex-1 bg-slate-200/80" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                Account
              </span>
              <span className="h-px flex-1 bg-slate-200/80" />
            </div>

            {user ? (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to={user.role === "ADMIN" ? "/admin" : "/dashboard"}
                  onClick={() => setOpen(false)}
                  className="py-2.5 px-4 rounded-full bg-white border border-slate-200 shadow-xs text-center text-xs font-extrabold text-slate-900"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    handleLogout();
                  }}
                  className="py-2.5 px-4 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white text-xs font-extrabold shadow-md shadow-red-600/25 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="py-3 px-4 rounded-full bg-white border border-slate-200 shadow-sm text-center text-sm font-extrabold text-slate-900 hover:bg-slate-50 transition"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="py-3 px-4 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white text-center text-sm font-extrabold shadow-lg shadow-red-600/25 hover:from-red-700 hover:to-rose-700 transition"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <p className="text-center text-xs font-medium text-slate-400">
              &copy; {new Date().getFullYear()} VINIX Technology.
            </p>
          </div>
          </div>
        </div>
      )}
    </header>
  );
}
