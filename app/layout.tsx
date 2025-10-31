// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Contact — My App",
  description: "Simple contact form — Next.js + Nodemailer",
};

type Props = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Readonly<Props>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-800`}
      >
        <div className="min-h-screen flex flex-col">
          {/* Header */}
          <header className="border-b bg-white/80 backdrop-blur-sm">
            <div className="mx-auto max-w-4xl px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                  K
                </div>
                <div>
                  <h1 className="text-lg font-semibold">K’s Contact</h1>
                  <p className="text-xs text-gray-500">Drop a message — it will be emailed to me.</p>
                </div>
              </div>
              <nav className="text-sm text-gray-600">
                {/* Add links if you like */}
                <span className="px-2">Home</span>
              </nav>
            </div>
          </header>

          {/* Main content */}
          <main className="flex-1 flex items-center justify-center p-6">
            <div className="w-full max-w-2xl">{children}</div>
          </main>

          {/* Footer */}
          <footer className="border-t">
            <div className="mx-auto max-w-4xl px-4 py-4 text-xs text-gray-500">
              © {new Date().getFullYear()} Bytelight — All rights reserved.
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
