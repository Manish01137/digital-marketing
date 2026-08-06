import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emberyx — Social Media Marketing Agency",
  description:
    "Emberyx builds brands that move — creative content and growth technology, under one roof.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        {/* Satoshi, loaded from Fontshare's hosted CDN rather than self-hosted
            .woff2 files — self-hosting requires written consent from the
            foundry (ITF); this stays within Fontshare's free license. */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bgprimary text-textprimary font-body">
        {children}
      </body>
    </html>
  );
}
