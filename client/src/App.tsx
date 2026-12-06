import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { fetchJson } from "./lib/api";
import HomePage from "./pages/HomePage";
import CoursesPage from "./pages/CoursesPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import TopicLearnPage from "./pages/TopicLearnPage";
import ExamRunnerPage from "./pages/ExamRunnerPage";
import StudentDashboardPage from "./pages/StudentDashboardPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AboutPage from "./pages/AboutPage";
import ReviewsPage from "./pages/ReviewsPage";
import ContactPage from "./pages/ContactPage";
import VerifyCertificatePage from "./pages/VerifyCertificatePage";
import CertificateViewPage from "./pages/CertificateViewPage";

export default function App() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith("/admin");
  const isDashboardRoute = pathname.startsWith("/dashboard");
  const isLearnRoute = pathname.startsWith("/learn");
  const isExamRoute = pathname.startsWith("/exam");
  const isAuthRoute = pathname === "/login" || pathname === "/register";
  const isCertificateViewRoute =
    pathname.startsWith("/certificates/") && pathname !== "/certificates/verify";
  const hideFooter =
    isAdminRoute ||
    isDashboardRoute ||
    isLearnRoute ||
    isExamRoute ||
    isCertificateViewRoute;

  useEffect(() => {
    try {
      if (!sessionStorage.getItem("vinix_courses_cache_v2")) {
        void fetchJson<{ courses?: any[] }>("/api/courses", undefined, 1).then((res) => {
          if (res.ok && Array.isArray(res.data?.courses)) {
            try {
              sessionStorage.setItem(
                "vinix_courses_cache_v2",
                JSON.stringify(res.data.courses)
              );
            } catch {
              // Ignore quota errors
            }
          }
        });
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased overflow-x-clip">
      <Navbar />
      <main className="flex-1 w-full min-w-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:slug" element={<CourseDetailPage />} />
          <Route path="/learn/:courseSlug/:topicId" element={<TopicLearnPage />} />
          <Route path="/exam/:attemptId" element={<ExamRunnerPage />} />
          <Route path="/dashboard" element={<StudentDashboardPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/certificates/verify" element={<VerifyCertificatePage />} />
          <Route path="/certificates/:code" element={<CertificateViewPage />} />
        </Routes>
      </main>
      {!hideFooter && (
        <div className={isAuthRoute ? "hidden md:block" : undefined}>
          <Footer />
        </div>
      )}
    </div>
  );
}
