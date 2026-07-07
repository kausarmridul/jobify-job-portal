import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ClientProvider from "@/components/Hoc/ClientProvider";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/Helper/ScrollToTop";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Jobify | Find Your Dream Job",
  description: "Find your dream job using Jobify.",

  openGraph: {
    title: "Jobify | Find Your Dream Job",
    description: "Find your dream job using Jobify.",
    url: "/og-image.png",
    siteName: "Jobify",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jobify - Find Your Dream Job",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Jobify | Find Your Dream Job",
    description: "Find your dream job using Jobify.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <ClientProvider>
      <html lang="en" className={`${jakartaSans.className} h-full antialiased`}>
        <body className="min-h-full flex flex-col">
          <Navbar />
          {children}
          <Footer />
          <ScrollToTop />
        </body>
      </html>
    </ClientProvider>
  );
}
