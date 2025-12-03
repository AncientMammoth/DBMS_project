import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Blood Donation Management System",
  description: "Centralized platform for managing blood donations, inventory, and requests",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <nav className="bg-red-700 text-white shadow-lg sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
            <a href="/" className="text-2xl font-bold">
              🩸 Blood Bank System
            </a>
            <div className="space-x-4 hidden sm:flex">
              <a href="/" className="hover:text-red-100 transition">
                Dashboard
              </a>
              <a href="/donors" className="hover:text-red-100 transition">
                Donors
              </a>
              <a href="/hospitals" className="hover:text-red-100 transition">
                Hospitals
              </a>
              <a href="/requests" className="hover:text-red-100 transition">
                Requests
              </a>
            </div>
          </div>
        </nav>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
