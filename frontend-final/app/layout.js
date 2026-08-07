import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata = {
  title: "YouExplore",
  description: "Discover tourist attractions, events and festivals across Nigeria.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${jakarta.variable} bg-frame antialiased`}>
        <AuthProvider>
          <div className="p-2 sm:p-3 lg:p-4">
            <div className="mx-auto max-w-[1600px] overflow-hidden rounded-[1.75rem] bg-background sm:rounded-[2.25rem]">
              <Navbar />
              <main>{children}</main>
              <Footer />
            </div>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
