import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ashwin Ravichandran | AI & Machine Learning Engineer",
  description: "Portfolio of Ashwin Ravichandran, a Computer Science undergraduate specializing in Artificial Intelligence & Machine Learning. Experience in predictive modeling, data science, and AI development.",
  keywords: ["Ashwin Ravichandran", "AI", "Machine Learning", "Data Science", "Computer Science", "Portfolio", "Developer"],
  authors: [{ name: "Ashwin Ravichandran" }],
  creator: "Ashwin Ravichandran",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/ashwinpy27",
    title: "Ashwin Ravichandran | AI & Machine Learning Portfolio",
    description: "Computer Science undergraduate specializing in AI & ML, with experience in predictive modeling, data science, and AI systems.",
    siteName: "Ashwin Ravichandran Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashwin Ravichandran | AI & Machine Learning Portfolio",
    description: "Computer Science undergraduate specializing in AI & ML.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark scroll-smooth h-full antialiased`}
    >
      <body className="bg-black text-gray-200 min-h-full font-sans overflow-x-hidden selection:bg-cyan-500/20 selection:text-cyan-300">
        {children}
      </body>
    </html>
  );
}
