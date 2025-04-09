import { type NextRequest, NextResponse } from "next/server"
import fs from "fs/promises"
import path from "path"
import { existsSync, mkdirSync } from "fs"
import { z } from "zod"

export const dynamic = "force-dynamic"

// Schema per la validazione dei brani
const trackSchema = z.object({
  id: z.string(),
  title: z.string(),
  artist: z.string(),
  year: z.string(),
  file: z.string(),
  duration: z.string().optional(),
  description: z.string().optional(),
  coverImage: z.string().optional(),
  order: z.number().optional(),
})

export async function POST(request: NextRequest) {
  try {
    // Ottieni i dati dalla richiesta
    const trackData = await request.json()

    // Valida i dati
    const validatedTrack = trackSchema.parse(trackData)

    // Ottieni tutti i brani esistenti
    let tracks = []

    try {
      // Verifica se siamo in un ambiente serverless (Vercel)
      const isServerless = process.env.VERCEL === "1"

      if (isServerless) {
        // In ambiente serverless, leggi i dati da un file JSON remoto o da un database
        try {
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_SITE_URL || request.headers.get("origin")}/api/tracks`,
          )
          if (response.ok) {
            tracks = await response.json()
          }
        } catch (error) {
          console.error("Errore nel recupero dei brani dall'API:", error)
        }
      } else {
        // In ambiente di sviluppo locale, leggi dal filesystem
        const tracksDir = path.join(process.cwd(), "public", "tracks")
        const metadataPath = path.join(tracksDir, "metadata.json")

        if (!existsSync(tracksDir)) {
          mkdirSync(tracksDir, { recursive: true })
        }

        if (existsSync(metadataPath)) {
          const data = await fs.readFile(metadataPath, "utf-8")
          tracks = JSON.parse(data)
        }
      }
    } catch (error) {
      console.error("Errore nel recupero dei brani esistenti:", error)
    }

    // Trova l'indice del brano se esiste già
    const index = tracks.findIndex((t: any) => t.id === validatedTrack.id)

    if (index !== -1) {
      // Aggiorna il brano esistente
      tracks[index] = validatedTrack
    } else {
      // Aggiungi il nuovo brano
      tracks.push(validatedTrack)
    }

    // Salva i dati aggiornati
    try {
      // Verifica se siamo in un ambiente serverless (Vercel)
      const isServerless = process.env.VERCEL === "1"

      if (isServerless) {
        // In ambiente serverless, salva i dati tramite un servizio esterno
        // Per ora, utilizziamo un approccio semplificato con un file JSON locale
        const tracksDir = path.join(process.cwd(), "public", "tracks")
        const metadataPath = path.join(tracksDir, "metadata.json")

        if (!existsSync(tracksDir)) {
          mkdirSync(tracksDir, { recursive: true })
        }

        await fs.writeFile(metadataPath, JSON.stringify(tracks, null, 2), "utf-8")
      } else {
        // In ambiente di sviluppo locale, salva sul filesystem
        const tracksDir = path.join(process.cwd(), "public", "tracks")
        const metadataPath = path.join(tracksDir, "metadata.json")

        if (!existsSync(tracksDir)) {
          mkdirSync(tracksDir, { recursive: true })
        }

        await fs.writeFile(metadataPath, JSON.stringify(tracks, null, 2), "utf-8")
      }
    } catch (error) {
      console.error("Errore nel salvataggio dei dati:", error)
      return NextResponse.json(
        {
          success: false,
          message: `Errore nel salvataggio dei dati: ${error instanceof Error ? error.message : "Errore sconosciuto"}`,
        },
        { status: 500 },
      )
    }

    // Restituisci una risposta di successo
    return NextResponse.json({
      success: true,
      message: "Brano salvato con successo",
      track: validatedTrack,
    })
  } catch (error) {
    console.error("Errore nel salvataggio del brano:", error)
    return NextResponse.json(
      {
        success: false,
        message: `Errore nel salvataggio del brano: ${error instanceof Error ? error.message : "Errore sconosciuto"}`,
      },
      { status: 500 },
    )
  }
}

