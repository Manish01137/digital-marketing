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
      <body className="min-h-full flex flex-col bg-bgprimary text-textprimary font-body">
        {children}
      </body>
    </html>
  );
}
