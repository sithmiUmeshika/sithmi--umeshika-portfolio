import type { Metadata } from "next";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sithmi Umeshika | Data Science Portfolio",
  description:
    "Portfolio of Sithmi Umeshika Dissanayaka, a fourth-year Data Science undergraduate focused on machine learning, AI, data analytics, and intelligent application development.",
  keywords: [
    "Sithmi Umeshika",
    "Data Science",
    "Machine Learning",
    "Artificial Intelligence",
    "Data Analytics",
    "Deep Learning",
    "Portfolio",
    "SLTC Research University",
  ],
  authors: [
    {
      name: "Sithmi Umeshika Dissanayaka",
    },
  ],
  creator: "Sithmi Umeshika Dissanayaka",
  openGraph: {
    title: "Sithmi Umeshika | Data Science Portfolio",
    description:
      "Explore my projects, skills, education, leadership experience, and certifications in data science and machine learning.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}