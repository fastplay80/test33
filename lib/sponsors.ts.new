"use server"

import fs from "fs"
import path from "path"
import { v4 as uuidv4 } from "uuid"
import { put } from "@vercel/blob"

// Percorso del file JSON degli sponsor
const sponsorsFilePath = path.join(process.cwd(), "data", "sponsors.json")

// Tipo per gli sponsor
export type Sponsor = {
  id: string
  name: string
  category: string
  website?: string
  description?: string
  logo?: string
}

// Assicura che la directory data esista
function ensureDirectoryExists() {
  try {
    const dataDir = path.join(process.cwd(), "data")
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }
    return true
  } catch (error) {
    console.error("Error creating data directory:", error)
    return false
  }
}

// Legge tutti gli sponsor dal file JSON
export async function getSponsors(): Promise<Sponsor[]> {
  try {
    if (!ensureDirectoryExists()) {
      return []
    }

    if (!fs.existsSync(sponsorsFilePath)) {
      // Se il file non esiste, crea un file vuoto
      fs.writeFileSync(sponsorsFilePath, JSON.stringify([], null, 2))
      return []
    }

    const data = fs.readFileSync(sponsorsFilePath, "utf8")

    // Handle empty file
    if (!data || data.trim() === "") {
      fs.writeFileSync(sponsorsFilePath, JSON.stringify([], null, 2))
      return []
    }

    try {
      return JSON.parse(data)
    } catch (parseError) {
      console.error("Error parsing sponsors JSON:", parseError)
      // If the file is corrupted, reset it
      fs.writeFileSync(sponsorsFilePath, JSON.stringify([], null, 2))
      return []
    }
  } catch (error) {
    console.error("Errore durante la lettura degli sponsor:", error)
    // In caso di errore, restituisci un array vuoto
    return []
  }
}

// Recupera uno sponsor specifico per ID
export async function getSponsorById(id: string): Promise<Sponsor | null> {
  try {
    const sponsors = await getSponsors()
    return sponsors.find((sponsor) => sponsor.id === id) || null
  } catch (error) {
    console.error("Errore durante il recupero dello sponsor:", error)
    return null
  }
}

// Salva gli sponsor nel file JSON
async function saveSponsors(sponsors: Sponsor[]) {
  try {
    if (!ensureDirectoryExists()) {
      throw new Error("Impossibile creare la directory per salvare gli sponsor")
    }

    // Make sure the data is valid before saving
    if (!Array.isArray(sponsors)) {
      throw new Error("I dati degli sponsor non sono validi")
    }

    // Write to a temporary file first
    const tempFilePath = `${sponsorsFilePath}.tmp`
    fs.writeFileSync(tempFilePath, JSON.stringify(sponsors, null, 2))

    // Then rename to the actual file (atomic operation)
    fs.renameSync(tempFilePath, sponsorsFilePath)

    return true
  } catch (error) {
    console.error("Errore durante il salvataggio degli sponsor:", error)
    throw new Error("Impossibile salvare gli sponsor")
  }
}

// Crea un nuovo sponsor
export async function createSponsor(formData: FormData) {
  try {
    console.log("Starting sponsor creation process")

    const name = formData.get("name") as string
    if (!name) {
      return { success: false, error: "Il nome dello sponsor è obbligatorio" }
    }

    const category = formData.get("category") as string
    if (!category) {
      return { success: false, error: "La categoria dello sponsor è obbligatoria" }
    }

    const website = formData.get("website") as string
    const description = formData.get("description") as string

    console.log("Creating sponsor with data:", { name, category, website, description })

    // Crea un nuovo sponsor
    const newSponsor: Sponsor = {
      id: uuidv4(),
      name,
      category,
      website: website || undefined,
      description: description || undefined,
    }

    // Gestisce il caricamento del logo
    const logoFile = formData.get("logo") as File
    if (logoFile && logoFile instanceof File && logoFile.size > 0) {
      try {
        console.log("Uploading logo file:", logoFile.name, logoFile.size)
        const fileExtension = logoFile.name.split(".").pop() || "png"
        const fileName = `sponsor-${newSponsor.id}-${Date.now()}.${fileExtension}`

        // Carica il logo su Vercel Blob
        const blob = await put(fileName, logoFile, {
          access: "public",
        })

        newSponsor.logo = blob.url
        console.log("Logo uploaded successfully:", blob.url)
      } catch (uploadError) {
        console.error("Error uploading logo:", uploadError)
        // Continue without logo if upload fails
      }
    }

    // Aggiunge il nuovo sponsor alla lista
    console.log("Fetching existing sponsors")
    const sponsors = await getSponsors()
    sponsors.push(newSponsor)

    // Salva la lista aggiornata
    console.log("Saving updated sponsors list")
    await saveSponsors(sponsors)
    console.log("Sponsor created successfully")

    return { success: true, sponsor: newSponsor }
  } catch (error) {
    console.error("Errore durante la creazione dello sponsor:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Errore durante la creazione dello sponsor",
    }
  }
}

// Aggiorna uno sponsor esistente
export async function updateSponsor(id: string, formData: FormData) {
  try {
    console.log("Starting sponsor update process for ID:", id)

    const sponsors = await getSponsors()
    const sponsorIndex = sponsors.findIndex((s) => s.id === id)

    if (sponsorIndex === -1) {
      return { success: false, error: "Sponsor non trovato" }
    }

    const sponsor = sponsors[sponsorIndex]

    // Aggiorna i dati dello sponsor
    const name = formData.get("name") as string
    if (!name) {
      return { success: false, error: "Il nome dello sponsor è obbligatorio" }
    }
    sponsor.name = name

    const category = formData.get("category") as string
    if (!category) {
      return { success: false, error: "La categoria dello sponsor è obbligatoria" }
    }
    sponsor.category = category

    // Website and description are optional
    const website = formData.get("website") as string
    sponsor.website = website || undefined

    const description = formData.get("description") as string
    sponsor.description = description || undefined

    console.log("Updating sponsor with data:", {
      name,
      category,
      website: sponsor.website,
      description: sponsor.description,
    })

    // Gestisce il caricamento del logo
    const logoFile = formData.get("logo") as File
    const removeLogo = formData.get("removeLogo") === "true"

    if (removeLogo) {
      // Rimuove il logo esistente
      console.log("Removing existing logo")
      sponsor.logo = undefined
    } else if (logoFile && logoFile instanceof File && logoFile.size > 0) {
      try {
        console.log("Uploading new logo file:", logoFile.name, logoFile.size)
        // Carica un nuovo logo
        const fileExtension = logoFile.name.split(".").pop() || "png"
        const fileName = `sponsor-${sponsor.id}-${Date.now()}.${fileExtension}`

        // Carica il logo su Vercel Blob
        const blob = await put(fileName, logoFile, {
          access: "public",
        })

        sponsor.logo = blob.url
        console.log("Logo uploaded successfully:", blob.url)
      } catch (uploadError) {
        console.error("Error uploading logo:", uploadError)
        // Continue without changing logo if upload fails
      }
    }

    // Salva la lista aggiornata
    console.log("Saving updated sponsors list")
    await saveSponsors(sponsors)
    console.log("Sponsor updated successfully")

    return { success: true, sponsor }
  } catch (error) {
    console.error("Errore durante l'aggiornamento dello sponsor:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Errore durante l'aggiornamento dello sponsor",
    }
  }
}

// Elimina uno sponsor
export async function deleteSponsor(id: string) {
  try {
    console.log("Starting sponsor deletion process for ID:", id)

    const sponsors = await getSponsors()
    const updatedSponsors = sponsors.filter((sponsor) => sponsor.id !== id)

    // Salva la lista aggiornata
    console.log("Saving updated sponsors list after deletion")
    await saveSponsors(updatedSponsors)
    console.log("Sponsor deleted successfully")

    return { success: true }
  } catch (error) {
    console.error("Errore durante l'eliminazione dello sponsor:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Errore durante l'eliminazione dello sponsor",
    }
  }
}

