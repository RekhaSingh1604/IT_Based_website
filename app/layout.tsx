import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),

  title: {
    default: "More Technologies — Digital Solutions That Move Businesses Forward",
    template: "%s | More Technologies",
  },

  description:
    "Nexora Technologies builds intelligent digital experiences, scalable software, cloud solutions, AI systems and secure technology platforms.",

  keywords: [
    "software development",
    "web development",
    "mobile app development",
    "AI development",
    "cloud solutions",
    "cybersecurity",
    "UI UX design",
    "digital transformation",
  ],

  authors: [{ name: "More Technologies" }],

  openGraph: {
    title:
      "Nexora Technologies — Building Digital Solutions That Move Businesses Forward",
    description:
      "Premium software development, AI, cloud and digital transformation solutions.",
    url: "https://example.com",
    siteName: "Nexora Technologies",
    type: "website",
    images: [
      {
        // url: "/og-image.png",
        url: "https://example.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Technology and Innovation",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nexora Technologies",
    description:
      "Building digital solutions that move businesses forward.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}