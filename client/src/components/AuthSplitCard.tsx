import type { ReactNode } from "react";
import { assetUrl } from "@/lib/api";

interface AuthSplitCardProps {
  children: ReactNode;
}

export function AuthSplitCard({ children }: AuthSplitCardProps) {
  return (
    <div className="min-h-[calc(100vh-65px)] relative overflow-hidden bg-gradient-to-br from-rose-50/80 via-white to-red-50/70 flex items-center justify-center px-4 py-12">
      {/* Diagonal Crimson & Soft Blush Corner Waves Matching Reference */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-gradient-to-br from-red-600/20 via-rose-400/15 to-transparent blur-2xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-24 w-96 h-96 rounded-full bg-gradient-to-tl from-red-600/25 via-rose-400/15 to-transparent blur-2xl" />
      <div className="pointer-events-none absolute top-0 left-0 w-40 h-2 bg-gradient-to-r from-red-600 to-rose-500 rounded-br-full" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-44 h-2 bg-gradient-to-l from-red-600 to-rose-500 rounded-tl-full" />

      <div className="relative z-10 w-full max-w-4xl rounded-[2rem] bg-white shadow-2xl shadow-rose-950/10 border border-slate-100 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
        {/* Left Branding Panel */}
        <div className="md:col-span-5 relative bg-gradient-to-b from-rose-50/50 via-white to-rose-50/70 border-b md:border-b-0 md:border-r border-slate-100 p-8 sm:p-10 flex flex-col items-center justify-center text-center">
          <div className="pointer-events-none absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-rose-100/70 to-transparent rounded-br-full" />
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-tr from-rose-100/60 via-transparent to-transparent" />

          <div className="relative z-10 space-y-4">
            <img
              src={assetUrl("/images/vinix-logo.png")}
              alt="VINIX"
              className="h-16 sm:h-20 w-auto mx-auto object-contain drop-shadow-xs"
            />
            <div>
              <div className="text-3xl sm:text-4xl font-black tracking-tight leading-none">
                <span className="text-slate-900">VIN</span>
                <span className="text-red-600">IX</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm font-medium text-slate-600">
                Course Learning Platform
              </p>
            </div>

            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-red-600 to-transparent mx-auto" />

            <p className="text-xs sm:text-sm italic font-medium text-slate-800 tracking-wide">
              Learn <span className="text-red-500 mx-1">•</span>{" "}
              <span className="text-red-600 font-semibold">Practice</span>{" "}
              <span className="text-red-500 mx-1">•</span> Grow
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center bg-white">
          {children}
        </div>
      </div>
    </div>
  );
}
