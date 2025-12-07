import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Villagers Tech | Innovative Digital Solutions",
  description:
    "Villagers Tech delivers cutting-edge web development, mobile apps, AI solutions, and digital transformation services. Founded by Ravii Kandekar & Daya Walve.",
  keywords: "web development, mobile apps, AI solutions, digital transformation, software development, Villagers Tech",
  authors: [{ name: "Ravii Kandekar" }, { name: "Daya Walve" }],
  openGraph: {
    title: "Villagers Tech | Innovative Digital Solutions",
    description: "Transform your business with cutting-edge technology solutions",
    type: "website",
    locale: "en_US",
    siteName: "Villagers Tech",
  },
  twitter: {
    card: "summary_large_image",
    title: "Villagers Tech | Innovative Digital Solutions",
    description: "Transform your business with cutting-edge technology solutions",
  },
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
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
