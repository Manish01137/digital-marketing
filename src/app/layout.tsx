import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const defaultTitle = "Glowrithm Media — Social Media Marketing Agency";
const defaultDescription =
  "Glowrithm Media builds brands that move — creative content and growth technology, under one roof. Based in Gwalior, Madhya Pradesh.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Glowrithm Media",
  },
  description: defaultDescription,
  keywords: [
    "social media marketing agency",
    "digital marketing agency Gwalior",
    "creative content agency",
    "growth marketing",
    "Glowrithm Media",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Glowrithm Media",
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-bgprimary text-textprimary font-body">
        {children}
      </body>
    </html>
  );
}
