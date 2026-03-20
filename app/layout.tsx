import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Serif, Mona_Sans} from "next/font/google";

import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import  Navbar from "@/components/Navbar";


const ibmPlexSerif =  IBM_Plex_Serif({
    display: 'swap',
    subsets: ['latin'],
    variable: '--font-ibm-plex-serif',
    weight: ['400', '500', '600', '700']
})

const monSans = Mona_Sans({
    variable: '--fort-mona-sans',
    subsets: ['latin'],
    display: 'swap'
})

export const metadata: Metadata ={
    title: "Bookified",
    description: "Transform your books into interactive AI conversations. Upload PDFs, and chat with your books using voice"

}
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSerif.variable} ${monSans.variable}  relative font-sans antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <Navbar />
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
