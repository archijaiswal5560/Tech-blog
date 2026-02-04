import "./globals.css";
import type { Metadata } from "next";

import Header from "../app/components/layout/Header";
import Footer from "../app/components/layout/Footer";

export const metadata: Metadata = {
  title: "Tech Blog",
  description: "Latest technology articles and insights",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">

        <Header />

        <main className="flex-grow">
          {children}
        </main>

        <Footer />

      </body>
    </html>
  );
}
