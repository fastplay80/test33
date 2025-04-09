"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Menu } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useMobile } from "@/hooks/use-mobile"

export default function LayoutMobile({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState("home")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isMobile = useMobile()

  // Imposta la tab attiva in base al percorso
  useEffect(() => {
    const path = window.location.pathname
    if (path === "/") setActiveTab("home")
    else if (path.includes("/aniello-de-vita")) setActiveTab("aniello")
    else if (path.includes("/edizioni")) setActiveTab("edizioni")
    else if (path.includes("/vincitori")) setActiveTab("vincitori")
    else if (path.includes("/playlist")) setActiveTab("playlist")
    else if (path.includes("/gallery")) setActiveTab("gallery")
    else if (path.includes("/contatti")) setActiveTab("contatti")
  }, [])

  if (!isMobile) return null

  return (
    <div className="flex flex-col min-h-screen bg-festival-orange text-white" style={{backgroundColor: "#FF4500", border: "3px solid yellow"}}>
      {/* Header con logo e menu */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 py-2 bg-black bg-opacity-50 backdrop-blur-sm border-b border-white border-opacity-20">
        <Link href="/" className="flex items-center">
          <div className="relative h-8 w-20">
            <Image
              src="/images/logo.png"
              alt="Premio Aniello De Vita Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/download/modulo-iscrizione"
            className="bg-white text-festival-orange text-xs font-bold py-1 px-2 rounded-full hover:bg-opacity-90 transition-all"
          >
            Iscrizione
          </Link>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-1 bg-white bg-opacity-10 rounded-md"
          >
            <Menu className="w-5 h-5 text-white" />
          </button>
        </div>
      </header>

      {/* Barra di navigazione rapida in alto sotto l'header */}
      <div className="fixed top-[40px] left-0 right-0 z-40 bg-black bg-opacity-30 backdrop-blur-sm overflow-x-auto whitespace-nowrap py-1 px-2 border-b border-white border-opacity-10">
        <div className="flex space-x-3 px-2">
          <NavLink href="/" label="Home" isActive={activeTab === "home"} />
          <NavLink href="/aniello-de-vita" label="Aniello" isActive={activeTab === "aniello"} />
          <NavLink href="/edizioni" label="Edizioni" isActive={activeTab === "edizioni"} />
          <NavLink href="/vincitori" label="Vincitori" isActive={activeTab === "vincitori"} />
          <NavLink href="/playlist" label="Playlist" isActive={activeTab === "playlist"} />
          <NavLink href="/gallery" label="Gallery" isActive={activeTab === "gallery"} />
        </div>
      </div>

      {/* Menu mobile */}
      {isMenuOpen && (
        <div className="fixed top-[40px] left-0 right-0 bottom-0 z-50 bg-black bg-opacity-95 backdrop-blur-md overflow-y-auto">
          <nav className="container mx-auto px-4 py-4 flex flex-col space-y-2">
            <Link
              href="/"
              className="text-white font-medium py-2 hover:bg-white hover:bg-opacity-10 px-4 rounded-lg transition-all"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/aniello-de-vita"
              className="text-white font-medium py-2 hover:bg-white hover:bg-opacity-10 px-4 rounded-lg transition-all"
              onClick={() => setIsMenuOpen(false)}
            >
              Aniello De Vita
            </Link>
            <Link
              href="/edizioni"
              className="text-white font-medium py-2 hover:bg-white hover:bg-opacity-10 px-4 rounded-lg transition-all"
              onClick={() => setIsMenuOpen(false)}
            >
              Edizioni
            </Link>
            <Link
              href="/vincitori"
              className="text-white font-medium py-2 hover:bg-white hover:bg-opacity-10 px-4 rounded-lg transition-all"
              onClick={() => setIsMenuOpen(false)}
            >
              Vincitori
            </Link>
            <Link
              href="/playlist"
              className="text-white font-medium py-2 hover:bg-white hover:bg-opacity-10 px-4 rounded-lg transition-all"
              onClick={() => setIsMenuOpen(false)}
            >
              Playlist
            </Link>
            <Link
              href="/gallery"
              className="text-white font-medium py-2 hover:bg-white hover:bg-opacity-10 px-4 rounded-lg transition-all"
              onClick={() => setIsMenuOpen(false)}
            >
              Gallery
            </Link>
            <Link
              href="/video"
              className="text-white font-medium py-2 hover:bg-white hover:bg-opacity-10 px-4 rounded-lg transition-all"
              onClick={() => setIsMenuOpen(false)}
            >
              Video
            </Link>
            <Link
              href="/formazione"
              className="text-white font-medium py-2 hover:bg-white hover:bg-opacity-10 px-4 rounded-lg transition-all"
              onClick={() => setIsMenuOpen(false)}
            >
              Formazione
            </Link>
            <Link
              href="/contatti"
              className="text-white font-medium py-2 hover:bg-white hover:bg-opacity-10 px-4 rounded-lg transition-all"
              onClick={() => setIsMenuOpen(false)}
            >
              Contatti
            </Link>
          </nav>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 pt-[70px] pb-4 main-content">{children}</main>
    </div>
  );
}

function NavLink({ href, label, isActive }) {
  return (
    <Link
      href={href}
      className={`text-xs font-medium py-1 px-1.5 nav-link ${
        isActive 
          ? "text-white border-b border-white" 
          : "text-white text-opacity-70 hover:text-opacity-100"
      }`}
    >
      {label}
    </Link>
  );
}
