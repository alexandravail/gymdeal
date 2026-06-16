// src/app/layout.js
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "GymDeal — Negotiate a Lower Gym Membership",
  description: "Get a word-for-word script to negotiate a cheaper gym membership. AI-powered, free to use.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ margin: 0, background: "var(--bg)", color: "var(--text)" }}>
        {children}
      </body>
    </html>
  );
}
