import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Nusantara — Discover the Real Indonesia",
  description:
    "Locally curated travel experiences across Bali, Komodo, Raja Ampat, Nusa Penida, Lombok, and Labuan Bajo. Book authentic Indonesian adventures with instant confirmation.",
  keywords: ["Indonesia travel", "Bali tours", "Raja Ampat", "Komodo", "Nusa Penida", "Indonesian experiences"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
