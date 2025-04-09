import { type NextRequest, NextResponse } from "next/server"
import fs from "fs/promises"
import path from "path"
import { existsSync } from "fs"

export const dynamic = "force-dynamic"

// Dati hardcoded per i brani (usati quando non è possibile accedere al filesystem)
const hardcodedTracks = [
  {
    id: "2024-amen-belly-button",
    title: "Amen",
    artist: "BELLY BUTTON",
    year: "2024",
    file: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Amen%20-%20BELLY%20BUTTON%20%28%20vincitore%20premio%20NUOVO%20IMAIE%20e%20Premio%20Formazione%20Giovani%20Autori%29-i8IsBpv8yMP0OkpQTJHOrHsqHHof3H.mp3",
    description: "Vincitore premio NUOVO IMAIE e Premio Formazione Giovani Autori",
    order: 1,
  },
  {
    id: "2024-chiedimi-perche",
    title: "Chiedimi perché",
    artist: "MASTER",
    year: "2024",
    file: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Chiedimi%20perche%C2%B4-%20MASTER%20%282%29-rq1FRY5xcscST8rzGfCZxU9q6MNhPi.mp3",
    order: 2,
  },
  {
    id: "2024-anima-e-luna",
    title: "Anima & Luna",
    artist: "Artista",
    year: "2024",
    file: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/anima%26luna-6D5p7qtTWU2iLtwV5dKu2xjV6aLjpX.mp3",
    order: 3,
  },
  {
    id: "2024-la-ventana",
    title: "La Ventana",
    artist: "Artista",
    year: "2024",
    file: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LA%20VENTANA%20-B2cb9oQS5nTjGBfgyoUvKcx3J43oI3.mp3",
    order: 4,
  },
  {
    id: "2024-arcobaleno-pizzichino",
    title: "Arcobaleno Pizzichino",
    artist: "Denise Battaglia",
    year: "2024",
    file: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Denise%20Battaglia%20-%20ARCOBALENO%20PIZZICHINO%20%28Official%20Video%29-qlNKzbbe1LOj1qk84hEGTFddLJoUB1.mp3",
    order: 5,
  },
  {
    id: "2024-estinguiamoci",
    title: "Estinguiamoci",
    artist: "LUCA FOL",
    year: "2024",
    file: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LUCA%20FOL%20-%20Estinguiamoci-qlvcyg9fUUUZ4kqPvN6HsDkKE7K5Oa.mp3",
    order: 6,
  },
  {
    id: "2024-colpa-del-mondo",
    title: "Colpa del mondo",
    artist: "Mancino",
    year: "2024",
    file: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mancino%20-%20Colpa%20del%20mondo%20%282%29-vu5DpzCIJoC5HTFy3m3b8Wdn258qT0.mp3",
    order: 7,
  },
  {
    id: "2024-archimede",
    title: "Archimede",
    artist: "Cristian Albani",
    year: "2024",
    file: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Cristian%20Albani%20-%20Archimede%20%281%29-1OUrxBU9h7OzO80NwHuv76sFU8V090.mp3",
    order: 8,
  },
]

export async function GET(request: NextRequest) {
  try {
    // Verifica se siamo in un ambiente serverless (Vercel)
    const isServerless = process.env.VERCEL === "1"

    if (isServerless) {
      // In ambiente serverless, restituisci i dati hardcoded
      return NextResponse.json(hardcodedTracks)
    } else {
      // In ambiente di sviluppo locale, leggi dal filesystem
      const tracksDir = path.join(process.cwd(), "public", "tracks")
      const metadataPath = path.join(tracksDir, "metadata.json")

      if (!existsSync(metadataPath)) {
        // Se il file non esiste, restituisci i dati hardcoded
        return NextResponse.json(hardcodedTracks)
      }

      const data = await fs.readFile(metadataPath, "utf-8")
      const tracks = JSON.parse(data)

      return NextResponse.json(tracks)
    }
  } catch (error) {
    console.error("Errore nel recupero dei brani:", error)

    // In caso di errore, restituisci i dati hardcoded
    return NextResponse.json(hardcodedTracks)
  }
}

