import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rithiga Sadhasivam | Full Stack Developer | Generative AI | AWS Cloud",
  description:
    "Recruiter-friendly portfolio of Rithiga Sadhasivam — Software Engineer specializing in Full Stack Development, Generative AI, and AWS Cloud-native systems.",
  keywords: [
    "Rithiga Sadhasivam",
    "Full Stack Developer",
    "Generative AI",
    "AWS Cloud",
    "React",
    "Next.js",
    "AI Agents",
    "RAG",
    "Amazon Bedrock",
    "Software Engineer",
    "AI Procurement",
    "Knowledgebase",
  ],
  openGraph: {
    title: "Rithiga Sadhasivam | Software Engineer",
    description:
      "Building scalable web applications, AI-powered solutions, and cloud-native systems.",
    type: "website",
  },
};

/**
 * Root Layout
 * Defines the global structure of the application.
 * Includes fonts, metadata, and the ThemeProvider for dark mode support.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${montserrat.variable} font-sans antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
