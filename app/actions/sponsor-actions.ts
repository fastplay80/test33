"use server"

import { revalidatePath } from "next/cache"
import { createSponsor, updateSponsor, deleteSponsor } from "@/lib/sponsors"

export async function handleCreateSponsor(formData: FormData) {
  try {
    // Log the form data for debugging
    console.log("Creating sponsor with data:", {
      name: formData.get("name"),
      category: formData.get("category"),
      website: formData.get("website"),
      description: formData.get("description"),
      hasLogo: formData.has("logo") && (formData.get("logo") as File).size > 0,
    })

    const result = await createSponsor(formData)

    if (result.success) {
      revalidatePath("/admin/sponsors")
      revalidatePath("/sponsor")
    }

    return result
  } catch (error) {
    console.error("Error creating sponsor:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Si è verificato un errore durante la creazione dello sponsor",
    }
  }
}

export async function handleUpdateSponsor(id: string, formData: FormData) {
  try {
    const result = await updateSponsor(id, formData)

    if (result.success) {
      revalidatePath("/admin/sponsors")
      revalidatePath("/sponsor")
    }

    return result
  } catch (error) {
    console.error("Error updating sponsor:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Si è verificato un errore durante l'aggiornamento dello sponsor",
    }
  }
}

export async function handleDeleteSponsor(id: string) {
  try {
    const result = await deleteSponsor(id)

    if (result.success) {
      revalidatePath("/admin/sponsors")
      revalidatePath("/sponsor")
    }

    return result
  } catch (error) {
    console.error("Error deleting sponsor:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Si è verificato un errore durante l'eliminazione dello sponsor",
    }
  }
}

