import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Microorganisms",
  description: "Some filter for microorganisms",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="body">
        {children}
      </body>
    </html>
  );
}
