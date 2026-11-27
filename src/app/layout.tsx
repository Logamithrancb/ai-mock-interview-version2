import type { Metadata } from "next";
import { AuthProvider } from "@/components/auth/auth-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "mockyone - 3D Adaptive AI Mock Interview Platform",
  description:
    "Master technical, behavioral, and system design interviews with a lifelike 3D AI interviewer, real-time voice feedback, code sandboxes, and granular diagnostics.",
  icons: {
    icon: "/mascot.svg",
    shortcut: "/mascot.svg",
    apple: "/mascot.svg",
  },
  keywords: [
    "mockyone",
    "AI Interviewer",
    "Mock Interview",
    "System Design",
    "LeetCode Practice",
    "Technical Interview",
    "3D Avatar",
    "Career Preparation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className="min-h-screen flex flex-col font-sans antialiased selection:bg-emerald-500/20 selection:text-emerald-300 bg-background text-foreground">
        <AuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <Navbar />
            <main className="flex-1 flex flex-col">{children}</main>
            <Footer />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
