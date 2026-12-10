import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MBD Learning | Model-Based Definition",
  description: "Self-paced learning paths for Model-Based Definition, GD&T, PMI, and Teamcenter."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
