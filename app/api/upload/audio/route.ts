import { type NextRequest, NextResponse } from "next/server"
import { put } from "@vercel/blob"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const year = formData.get("year") as string
    const filename = (formData.get("filename") as string) || file.name

    if (!file) {
      return NextResponse.json({ success: false, message: "Nessun file fornito" }, { status: 400 })
    }

    if (!year) {
      return NextResponse.json({ success: false, message: "Anno non specificato" }, { status: 400 })
    }

    // Verifica che sia un file audio
    if (!file.type.includes("audio/")) {
      return NextResponse.json(
        { success: false, message: "Il file deve essere un file audio (MP3, WAV, etc.)" },
        { status: 400 },
      )
    }

    // Limita la dimensione del file a 50MB
    if (file.size > 50 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, message: "Il file è troppo grande. La dimensione massima è 50MB." },
        { status: 400 },
      )
    }

    // Genera un timestamp per il nome del file
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-")

    // Pulisci il nome del file originale
    const cleanFileName = filename
      .substring(0, filename.lastIndexOf("."))
      .replace(/[^a-z0-9]/gi, "-")
      .toLowerCase()
      .substring(0, 30) // Limita la lunghezza

    // Ottieni l'estensione del file
    const fileExt = filename.substring(filename.lastIndexOf(".")).toLowerCase()

    // Combina timestamp e nome pulito
    const safeFileName = `${timestamp}-${cleanFileName}${fileExt}`

    // Carica il file su Vercel Blob Storage
    const blob = await put(`audio/${year}/${safeFileName}`, file, {
      access: "public",
      contentType: file.type,
    })

    return NextResponse.json({
      success: true,
      message: "File caricato con successo",
      url: blob.url,
      originalName: filename,
    })
  } catch (error) {
    console.error("Errore nel caricamento del file audio:", error)
    return NextResponse.json(
      {
        success: false,
        message: `Errore nel caricamento del file: ${error instanceof Error ? error.message : "Errore sconosciuto"}`,
      },
      { status: 500 },
    )
  }
}

