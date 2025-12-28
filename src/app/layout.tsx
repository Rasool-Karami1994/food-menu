import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sokhari-kilooi-menu.vercel.app/"),

  title: {
    default: "سوخاری کیلویی",
    template: "%s | سوخاری کیلویی",
  },
  description: "منوی دیجیتال سوخاری کیلویی سعید",

  applicationName: "سوخاری کیلویی",
  creator: "سوخاری کیلویی سعید",
  keywords: ["سوخاری", "کیلویی", "منوی دیجیتال", "فست‌فود"],

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/images/logo.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },

  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "/",
    siteName: "سوخاری کیلویی",
    title: "سوخاری کیلویی",
    description: "منوی دیجیتال سوخاری کیلویی سعید",
    images: [
      {
        url: "/images/logo.webp",
        width: 1200,
        height: 630,
        alt: "سوخاری کیلویی - منوی دیجیتال",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "سوخاری کیلویی",
    description: "منوی دیجیتال سوخاری کیلویی سعید",
    images: ["/images/logo.webp"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa">
      <body>{children}</body>
    </html>
  );
}
