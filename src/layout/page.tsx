import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simple Next.js 15 Website",
  description: "A simple Next.js 15 site with Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <header className="bg-blue-600 text-white p-4">
          <nav className="container mx-auto flex gap-6">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="bg-gray-800 text-white text-center p-4 mt-8">
          © 2025 Simple Next.js Site
        </footer>
      </body>
    </html>
  );
}
