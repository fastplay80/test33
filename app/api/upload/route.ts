import { type NextRequest, NextResponse } from "next/server"
import { put } from "@vercel/blob"
import path from "path"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const uploadPath = (formData.get("path") as string) || "uploads"

    if (!file) {
      return NextResponse.json({ success: false, message: "Nessun file caricato" }, { status: 400 })
    }

    console.log(`Richiesta di upload ricevuta per il file: ${file.name}`)
    console.log(`Percorso di upload richiesto: ${uploadPath}`)

    // Ottieni l'estensione del file
    const originalName = file.name
    const fileExt = path.extname(originalName).toLowerCase()

    // Verifica che sia un'immagine o un file audio
    const allowedImageExtensions = [".jpg", ".jpeg", ".png", ".gif", ".svg", ".webp"]
    const allowedAudioExtensions = [".mp3", ".wav", ".ogg", ".m4a", ".flac"]
    const allowedExtensions = [...allowedImageExtensions, ...allowedAudioExtensions]

    if (!allowedExtensions.includes(fileExt)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Formato file non supportato. Sono consentiti solo JPG, PNG, GIF, SVG, WEBP, MP3, WAV, OGG, M4A e FLAC.",
        },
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

    // Crea un nome file univoco
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-")
    const cleanFileName = originalName
      .substring(0, originalName.lastIndexOf("."))
      .replace(/[^a-z0-9]/gi, "-")
      .toLowerCase()
      .substring(0, 30)

    const uniqueFilename = `${timestamp}-${cleanFileName}${fileExt}`

    // Percorso completo per Vercel Blob Storage
    const blobPath = `${uploadPath}/${uniqueFilename}`

    try {
      console.log(`Caricamento file su Vercel Blob Storage: ${blobPath}`)

      // Carica il file su Vercel Blob Storage
      const blob = await put(blobPath, file, {
        access: "public",
        contentType: file.type,
      })

      console.log(`File caricato con successo: ${blob.url}`)

      // Restituisci l'URL del blob
      return NextResponse.json({
        success: true,
        path: blob.url,
        filename: uniqueFilename,
        originalName: originalName,
      })
    } catch (uploadError) {
      console.error("Errore nel caricamento del file su Vercel Blob Storage:", uploadError)
      return NextResponse.json(
        {
          success: false,
          message: `Errore nel caricamento del file: ${uploadError instanceof Error ? uploadError.message : "Errore sconosciuto"}`,
        },
        { status: 500 },
      )
    }
  } catch (error) {
    console.error("Errore durante l'upload:", error)
    return NextResponse.json(
      {
        success: false,
        message: `Errore durante l'upload: ${error instanceof Error ? error.message : "Errore sconosciuto"}`,
      },
      { status: 500 },
    )
  }
}

