import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/layouts/Navigation";

export const metadata: Metadata = {
  title: "RPG Browser",
  description: "RPG Browser Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-gray-50 dark:bg-gray-900 min-h-screen">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
