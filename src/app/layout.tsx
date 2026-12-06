import type { Metadata, Viewport } from "next";
import { Oswald, Poppins } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { StarIntro, introScript } from "@/components/motion/StarIntro";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://theleapstar.com"),
  title: {
    default: "Leapstar | Building Great Mindsets",
    template: "%s | Leapstar",
  },
  description:
    "Building Great Mindsets. Leapstar brings students in grades 3–12 face to face with police chiefs, NASA leaders, founders and more. A student mentorship nonprofit based in Frisco, Texas.",
  openGraph: { siteName: "Leapstar", type: "website", locale: "en_US" },
  icons: { icon: "/brand/logo-star.png" },
};

export const viewport: Viewport = {
  themeColor: "#F5F8FC",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${oswald.variable} ${poppins.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-dvh bg-sky-50 text-navy-900">
        <StarIntro />
        <MotionProvider />
        <div aria-hidden className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[75] h-[3px] bg-teal-400" />
        <SiteHeader />
        <div id="main" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
