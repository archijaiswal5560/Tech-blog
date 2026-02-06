import "./globals.css";
import type { Metadata } from "next";

import Header from "../app/components/layout/Header";
import Footer from "../app/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Tech Blog | Latest Technology Articles",
    template: "%s | Tech Blog",
  },
  description:
    "Read the latest technology articles, tutorials, and insights on modern web development, AI, and software engineering.",

  openGraph: {
    title: "Tech Blog | Latest Technology Articles",
    description:
      "Stay updated with modern tech articles covering web development, AI, and software best practices.",
    type: "website",
    url: "https://your-vercel-url.vercel.app",
    images: [
      {
        url: "https://images.unsplash.com/photo-1516116216624-53e697fedbea",
        width: 1200,
        height: 630,
        alt: "Tech Blog Cover Image",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Tech Blog | Latest Technology Articles",
    description:
      "Latest tech articles, tutorials, and insights for modern developers.",
    images: [
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea",
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        {/* 🔹 Website Structured Data (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Tech Blog",
              url: "https://your-vercel-url.vercel.app",
              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://your-vercel-url.vercel.app/?search={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />

        <Header />

        <main className="flex-grow">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
