import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { SITE_URL } from "@/app/lib/site";
import ClickTracker from "@/app/components/ClickTracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dr. Bilal Siddiqui | Dentist in North Nazimabad, Karachi",
    template: "%s | Dr. Bilal Siddiqui",
  },
  description:
    "Dr. Bilal Siddiqui (BDS, RDS). Dental checkups, scaling and polishing, whitening, fillings and extractions in North Nazimabad, Karachi.",
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: "Dr. Bilal Siddiqui",
  },
  ...(gscVerification
    ? { verification: { google: gscVerification } }
    : {}),
};

const themeScript = `
(function () {
  try {
    if (localStorage.getItem("theme") !== "light") {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {
    document.documentElement.classList.add("dark");
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        {gaId && <GoogleAnalytics gaId={gaId} />}
        {gaId && <ClickTracker />}
      </body>
    </html>
  );
}