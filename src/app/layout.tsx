import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "University Event Management",
  description: "Manage and explore university events easily",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 flex flex-col min-h-screen">
        {/* Navbar */}
        <header className="bg-blue-800 text-white py-4 px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold">🎓 UniEvents</h1>
          <nav className="space-x-6">
            <a href="/" className="hover:text-gray-300">Home</a>
            <a href="/about" className="hover:text-gray-300">About</a>
            <a href="/events" className="hover:text-gray-300">Events</a>
            <a href="/contact" className="hover:text-gray-300">Contact</a>
          </nav>
        </header>

        {/* Main */}
        <main className="flex-1 p-8">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white text-center py-4">
          © 2025 UniEvents | Powered by Next.js & Tailwind
        </footer>
      </body>
    </html>
  );
}
