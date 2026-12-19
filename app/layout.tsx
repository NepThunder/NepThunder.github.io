import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nepthunder.github.io"),
  title: "Tek Narayan Chaudhary | Software Engineer",
  description:
    "Software engineer building Android, Flutter and Rust products, measured on real devices.",
  keywords: [
    "Tek Narayan Chaudhary",
    "NepThunder",
    "Android developer",
    "Flutter developer",
    "Rust developer",
    "software engineer Nepal",
  ],
  authors: [{ name: "Tek Narayan Chaudhary" }],
  creator: "Tek Narayan Chaudhary",
  openGraph: {
    title: "Tek Narayan Chaudhary | Software Engineer",
    description:
      "Android apps, backend services and a Rust core, tested on real devices.",
    url: "https://nepthunder.github.io",
    siteName: "Tek Narayan Chaudhary",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Tek Narayan Chaudhary | Software Engineer",
    description:
      "Android apps, backend services and a Rust core, tested on real devices.",
  },
  icons: { icon: "/icon.svg" },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("portfolio-theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="light";}})();`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
