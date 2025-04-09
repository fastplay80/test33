import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Premio Aniello De Vita",
  description: "Premio Aniello De Vita - Ideato da Lillo De Marco e prodotto da Cilento Music Festival",
  generator: 'v0.dev',
  themeColor: '#F44321',
  icons: {
    icon: '/images/logo.png'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it">
      <head>
        <meta name="theme-color" content="#F44321" />
        <meta name="apple-mobile-web-app-status-bar-style" content="#F44321" />
        <style dangerouslySetInnerHTML={{ __html: `
          html, body { 
            background-color: #F44321 !important; 
            background: #F44321 !important;
          }
        `}} />
      </head>
      <body style={{ backgroundColor: "#F44321" }} className={`${inter.className} min-h-screen flex flex-col bg-[#F44321]`}>
        <div className="page-background" style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "#F44321",
          zIndex: -1
        }}></div>
        
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
