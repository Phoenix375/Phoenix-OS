import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Phoenix OS",
  description: "An owner-controlled personal operating system for life, learning, and progress."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: `try{const p=localStorage.getItem("phoenix-theme")||"system";const d=p==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):p;document.documentElement.dataset.theme=d;document.documentElement.dataset.themePreference=p}catch{document.documentElement.dataset.theme="light"}` }} /></head>
      <body>{children}</body>
    </html>
  );
}
