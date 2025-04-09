"use client"

import { useState, useEffect } from "react"

export function useMobile() {
  // Inizializza come undefined per evitare mismatch tra SSR e client
  const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined)

  useEffect(() => {
    // Funzione per controllare se il dispositivo è mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    // Controlla all'inizio
    checkMobile()

    // Aggiungi event listener per il resize della finestra
    window.addEventListener("resize", checkMobile)

    // Cleanup
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Se siamo lato server o non ancora inizializzato, restituisci false
  // per mostrare la versione desktop di default
  return isMobile !== undefined ? isMobile : false
}

