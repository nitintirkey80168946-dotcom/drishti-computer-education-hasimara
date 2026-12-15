import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AuthModal } from "@/components/AuthModal";
import { RazorpayModal } from "@/components/RazorpayModal";
import { ToastBanner } from "@/components/ToastBanner";

export const metadata: Metadata = {
  title: "Drishti Computer Education Hasimara | AI & Computer Video Courses",
  description:
    "Recorded chapter-wise AI & Computer courses by Nitin Tirkey (Nitin Sir) at Drishti Computer Education Hasimara, Old Hasimara, Near SBI Bank, 2nd Floor Global Online Cafe. Verified via drishticomputereducation.com.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-slate-900 font-sans">
        <AuthProvider>
          <Suspense fallback={<div className="h-24 border-b border-slate-200 bg-white" />}>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
          <AuthModal />
          <RazorpayModal />
          <ToastBanner />
        </AuthProvider>
      </body>
    </html>
  );
}
