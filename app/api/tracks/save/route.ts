import { type NextRequest, NextResponse } from "next/server"
import fs from "fs/promises"
import path from "path"
import { existsSync, mkdirSync } from "fs"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    // Ottieni i dati dalla richiesta
    const tracks = await request.json()

    // Verifica se siamo in un ambiente serverless (Vercel)
    const isServerless = process.env.VERCEL === "1"

    if (isServerless) {
      // In ambiente serverless, non possiamo scrivere sul filesystem
      // Restituisci un messaggio di successo simulato
      return NextResponse.json({
        success: true,
        message: "Dati salvati con successo (simulato in ambiente serverless)",
      })
    } else {
      // In ambiente di sviluppo locale, salva sul filesystem
      const tracksDir = path.join(process.cwd(), "public", "tracks")
      const metadataPath = path.join(tracksDir, "metadata.json")

      if (!existsSync(tracksDir)) {
        mkdirSync(tracksDir, { recursive: true })
      }

      await fs.writeFile(metadataPath, JSON.stringify(tracks, null, 2), "utf-8")

      return NextResponse.json({
        success: true,
        message: "Dati salvati con successo",
      })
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
}

