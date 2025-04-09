"use server"

import fs from "fs/promises"
import path from "path"
import { existsSync } from "fs"
import { z } from "zod"
import { put } from "@vercel/blob"

const tracksDir = path.join(process.cwd(), "public", "tracks")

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

export type Track = z.infer<typeof trackSchema>

// Ottieni tutti i brani
export async function getAllTracks() {
  try {
    // Verifica se siamo in un ambiente serverless (Vercel)
    const isServerless = process.env.VERCEL === "1"

    let tracks = []

    if (isServerless) {
      // In ambiente serverless, leggi i dati da un file JSON remoto o da un database
      // Per ora, utilizziamo un approccio semplificato con un file JSON locale
      // In produzione, dovresti utilizzare un database o un servizio di storage
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SITE_URL || "https://v0-cilento-festival-website.vercel.app"}/api/tracks`,
        )
        if (response.ok) {
          tracks = await response.json()
        } else {
          console.error("Errore nel recupero dei brani dall'API:", await response.text())
          tracks = []
        }
      } catch (error) {
        console.error("Errore nel recupero dei brani dall'API:", error)
        tracks = []
      }
    } else {
      // In ambiente di sviluppo locale, leggi dal filesystem
      const metadataPath = path.join(tracksDir, "metadata.json")

      if (!existsSync(metadataPath)) {
        console.log("File metadata.json non trovato, creazione nuovo file")
        await fs.writeFile(metadataPath, JSON.stringify([], null, 2), "utf-8")
        return []
      }

      const data = await fs.readFile(metadataPath, "utf-8")
      tracks = JSON.parse(data)
    }

    // Ordina i brani per anno (decrescente) e poi per ordine
    return tracks.sort((a: Track, b: Track) => {
      if (a.year !== b.year) {
        return b.year.localeCompare(a.year)
      }

      if (a.order !== undefined && b.order !== undefined) {
        return a.order - b.order
      }

      if (a.order !== undefined) {
        return -1
      }

      if (b.order !== undefined) {
        return 1
      }

      return a.title.localeCompare(b.title)
    })
  } catch (error) {
    console.error("Errore nel recupero dei brani:", error)
    return []
  }
}

// Ottieni i brani per anno
export async function getTracksByYear(year: string) {
  const tracks = await getAllTracks()
  return tracks.filter((track: Track) => track.year === year)
}

// Ottieni un brano specifico
export async function getTrack(id: string) {
  const tracks = await getAllTracks()
  return tracks.find((track: Track) => track.id === id) || null
}

// Salva un brano
export async function saveTrack(track: Track) {
  try {
    const validatedTrack = trackSchema.parse(track)
    console.log(`Salvataggio brano: ${validatedTrack.title} (${validatedTrack.id})`)

    // Ottieni tutti i brani esistenti
    const tracks = await getAllTracks()

    // Trova l'indice del brano se esiste già
    const index = tracks.findIndex((t: Track) => t.id === validatedTrack.id)

    if (index !== -1) {
      console.log(`Aggiornamento brano esistente: ${validatedTrack.id}`)
      // Aggiorna il brano esistente
      tracks[index] = validatedTrack
    } else {
      console.log(`Aggiunta nuovo brano: ${validatedTrack.id}`)
      // Aggiungi il nuovo brano
      tracks.push(validatedTrack)
    }

    // Verifica se siamo in un ambiente serverless (Vercel)
    const isServerless = process.env.VERCEL === "1"

    if (isServerless) {
      // In ambiente serverless, salva i dati tramite API
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SITE_URL || "https://v0-cilento-festival-website.vercel.app"}/api/tracks/save`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(tracks),
          },
        )

        if (!response.ok) {
          throw new Error(`Errore nel salvataggio dei brani: ${await response.text()}`)
        }
      } catch (error) {
        console.error("Errore nel salvataggio dei brani tramite API:", error)
        throw error
      }
    } else {
      // In ambiente di sviluppo locale, salva sul filesystem
      const metadataPath = path.join(tracksDir, "metadata.json")
      await fs.writeFile(metadataPath, JSON.stringify(tracks, null, 2), "utf-8")
    }

    return {
      success: true,
      message: "Brano salvato con successo",
      track: validatedTrack,
    }
  } catch (error) {
    console.error("Errore nel salvataggio del brano:", error)
    return {
      success: false,
      message: `Errore nel salvataggio del brano: ${error instanceof Error ? error.message : "Errore sconosciuto"}`,
    }
  }
}

// Elimina un brano
export async function deleteTrack(id: string) {
  try {
    console.log(`Eliminazione brano: ${id}`)

    // Ottieni tutti i brani esistenti
    const tracks = await getAllTracks()

    // Trova il brano da eliminare
    const track = tracks.find((t: Track) => t.id === id)

    if (!track) {
      console.log(`Brano non trovato: ${id}`)
      return {
        success: false,
        message: "Brano non trovato",
      }
    }

    // Filtra il brano da eliminare dai metadati
    const updatedTracks = tracks.filter((t: Track) => t.id !== id)

    // Verifica se siamo in un ambiente serverless (Vercel)
    const isServerless = process.env.VERCEL === "1"

    if (isServerless) {
      // In ambiente serverless, salva i dati tramite API
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SITE_URL || "https://v0-cilento-festival-website.vercel.app"}/api/tracks/save`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedTracks),
          },
        )

        if (!response.ok) {
          throw new Error(`Errore nell'eliminazione del brano: ${await response.text()}`)
        }
      } catch (error) {
        console.error("Errore nell'eliminazione del brano tramite API:", error)
        throw error
      }
    } else {
      // In ambiente di sviluppo locale, salva sul filesystem
      const metadataPath = path.join(tracksDir, "metadata.json")
      await fs.writeFile(metadataPath, JSON.stringify(updatedTracks, null, 2), "utf-8")
    }

    return {
      success: true,
      message: "Brano eliminato con successo",
    }
  } catch (error) {
    console.error("Errore nell'eliminazione del brano:", error)
    return {
      success: false,
      message: `Errore nell'eliminazione del brano: ${error instanceof Error ? error.message : "Errore sconosciuto"}`,
    }
  }
}

// Carica un file MP3
export async function uploadTrackFile(formData: FormData) {
  try {
    console.log("Inizio caricamento file audio")

    const year = formData.get("year") as string
    const file = formData.get("file") as File

    if (!year || !file) {
      console.log("Anno o file mancanti")
      return {
        success: false,
        message: "Anno e file sono obbligatori",
      }
    }

    console.log(`Caricamento file: ${file.name}, dimensione: ${file.size} bytes, tipo: ${file.type}`)

    // Verifica che sia un file audio
    if (!file.type.includes("audio/")) {
      return {
        success: false,
        message: "Il file deve essere un file audio (MP3, WAV, etc.)",
      }
    }

    // Limita la dimensione del file a 50MB
    if (file.size > 50 * 1024 * 1024) {
      return {
        success: false,
        message: "Il file è troppo grande. La dimensione massima è 50MB.",
      }
    }

    // Genera un timestamp per il nome del file
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-")

    // Genera un nome file più sicuro
    const originalName = file.name
    const fileExt = path.extname(originalName).toLowerCase()

    // Pulisci il nome del file originale per usarlo come parte del nome file
    const cleanFileName = originalName
      .substring(0, originalName.lastIndexOf("."))
      .replace(/[^a-z0-9]/gi, "-")
      .toLowerCase()
      .substring(0, 30) // Limita la lunghezza

    // Combina timestamp e nome pulito
    const safeFileName = `${timestamp}-${cleanFileName}${fileExt}`

    // Percorso per Vercel Blob Storage
    const blobPath = `tracks/${year}/${safeFileName}`

    try {
      console.log(`Caricamento file su Vercel Blob Storage: ${blobPath}`)

      // Carica il file su Vercel Blob Storage
      const blob = await put(blobPath, file, {
        access: "public",
        contentType: file.type,
      })

      console.log(`File caricato con successo: ${blob.url}`)

      return {
        success: true,
        message: "File caricato con successo",
        filePath: blob.url,
        year: year,
        originalName: originalName,
      }
    } catch (uploadError) {
      console.error("Errore nel caricamento del file su Vercel Blob Storage:", uploadError)
      return {
        success: false,
        message: `Errore nel caricamento del file: ${uploadError instanceof Error ? uploadError.message : "Errore sconosciuto"}`,
      }
    }
  } catch (error) {
    console.error("Errore nel caricamento del file:", error)
    return {
      success: false,
      message: `Errore nel caricamento del file: ${error instanceof Error ? error.message : "Errore sconosciuto"}`,
    }
  }
}

