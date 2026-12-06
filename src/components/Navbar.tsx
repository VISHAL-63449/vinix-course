"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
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
  BookOpen
} from "lucide-react";

interface NavUser {
  id: string;
  name: string;
  email: string;
  role: "STUDENT" | "ADMIN";
}

export function Navbar() {
  const [user, setUser] = useState<NavUser | null>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setUser(d.user || null))
      .catch(() => setUser(null));
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "VINIX Technology",
          text: "Check out VINIX Technology Online Learning Platform!",
          url: window.location.href,
        });
      } catch (err) {
        console.log(err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/courses", label: "Courses", icon: BookOpen },
    { href: "/about", label: "About", icon: Info },
    { href: "/reviews", label: "Reviews", icon: MessageSquare },
    { href: "/contact", label: "Contact", icon: Mail },
    { href: "/certificates/verify", label: "Verify", icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.03)] py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left: VINIX Official Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <img
            src="/images/vinix-logo.png"
            alt="VINIX"
            className="h-9 w-auto object-contain hover:opacity-95 transition"
          />
        </Link>

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-7">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 text-sm font-medium transition ${
                  isActive
                    ? "text-red-500 font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-red-500" : "text-slate-400"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {user && (
            <Link
              href={user.role === "ADMIN" ? "/admin" : "/dashboard"}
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

        {/* Right Tools & Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {/* Dark mode toggle icon */}
          <button
            type="button"
            className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition cursor-pointer"
            title="Toggle theme"
          >
            <Moon className="w-4 h-4" />
          </button>

          {/* Share Pill Button */}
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
                href={user.role === "ADMIN" ? "/admin" : "/dashboard"}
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
              {/* Login Link */}
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-red-600 transition"
              >
                <LogIn className="w-4 h-4 text-slate-500" />
                <span>Login</span>
              </Link>

              {/* Register Gradient Pill Button */}
              <Link
                href="/register"
                className="px-5 py-2 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-sm font-semibold shadow-sm shadow-red-500/20 transition"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          aria-label="Toggle Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-slate-800" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div className="lg:hidden mt-2 mx-4 rounded-2xl bg-white border border-slate-100 shadow-xl p-4 space-y-2 text-sm">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl font-medium ${
                  isActive
                    ? "bg-red-50 text-red-600 font-semibold"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-red-600" : "text-slate-400"}`} />
                {item.label}
              </Link>
            );
          })}

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-purple-200 text-slate-700 bg-purple-50 text-xs font-semibold"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
            {user ? (
              <button
                onClick={handleLogout}
                className="text-xs font-semibold text-rose-600 py-1"
              >
                Logout ({user.name.split(" ")[0]})
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-700"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="px-4 py-1.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white text-xs font-semibold"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
