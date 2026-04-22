import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import Header from "./components/Header"
import Aurora from "./Aurora/Aurora"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "CryptoVault",
  description: "Web3 Crypto Screener — High-Frequency Terminal & Dashboard",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="dark relative min-h-screen bg-[#030708] text-white overflow-x-hidden">

        {/* Aurora background — fixed behind everything */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <Aurora
            colorStops={['#00ffe0', '#0066ff', '#7b2fff']}
            amplitude={1.2}
            blend={0.6}
            speed={0.8}
          />
        </div>

        {/* Dark overlay so text stays readable */}
        <div className="fixed inset-0 z-[1] pointer-events-none bg-[#030708]/70" />

        {/* Content on top */}
        <div className="relative z-[2] flex flex-col min-h-screen">
        
          <main className="flex-1">
            {children}
          </main>
        </div>

      </body>
    </html>
  )
}