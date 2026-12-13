import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rahulkumar.dev"),
  title: "Rahul Kumar | AI / LLM Engineer",
  description: "AI / LLM Engineer building RAG systems, autonomous agents, and next-generation applications.",
  openGraph: {
    title: "Rahul Kumar | AI / LLM Engineer",
    description: "AI / LLM Engineer • Agentic AI • Generative AI",
    images: ["/rahul-kumar.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
