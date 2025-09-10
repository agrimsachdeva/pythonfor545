import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { ProgressProvider } from "@/components/providers/ProgressProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Python Learning Hub - Interactive Python Tutorials",
  description: "Learn Python programming with interactive tutorials, visualizations, and in-browser code execution. Track your progress and earn achievements!",
  keywords: "Python, tutorial, programming, learn coding, interactive, visualization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}
      >
        <ProgressProvider>
          {children}
          <Toaster position="top-right" />
        </ProgressProvider>
      </body>
    </html>
  );
}
