import type { Metadata } from "next";
import { Quando } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'

config.autoAddCss = false; 

const quando = Quando({ weight: "400" });

export const metadata: Metadata = {
  title: "Connor Wray | Portfolio",
  description: "Personal portfolio of Connor Wray",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://cloud.umami.is/script.js" data-website-id="a0cf3b0c-fc8c-4e62-a61c-82e677e80ac6"></script>
      </head>
      <body className={quando.className}>
        <Navbar />
        <div>
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
          {children}
        </main>
        </div>
      </body>
    </html>
  );
}

// bg-green-950