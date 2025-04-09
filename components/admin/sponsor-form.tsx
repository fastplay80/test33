"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { z } from "zod"
import { Award, Upload, X } from "lucide-react"
import { handleCreateSponsor, handleUpdateSponsor } from "@/app/actions/sponsor-actions"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"

// Schema di validazione
const sponsorSchema = z.object({
  name: z.string().min(1, "Il nome è obbligatorio"),
  category: z.string().min(1, "La categoria è obbligatoria"),
  website: z.string().optional(), // Website is optional
  description: z.string().optional(),
})

type SponsorFormProps = {
  sponsor?: {
    id: string
    name: string
    category: string
    website?: string
    description?: string
    logo?: string
  }
  submitButtonText: string
}

export default function SponsorForm({ sponsor, submitButtonText }: SponsorFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [logoPreview, setLogoPreview] = useState<string | null>(sponsor?.logo || null)
  const [removeLogo, setRemoveLogo] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  // Gestisce il caricamento del logo
  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Prevent form submission when selecting a file
      e.preventDefault()

      const reader = new FileReader()
      reader.onloadend = () => {
        setLogoPreview(reader.result as string)
        setRemoveLogo(false)
      }
      reader.readAsDataURL(file)
    }
  }

  // Rimuove il logo
  const handleRemoveLogo = (e: React.MouseEvent) => {
    // Prevent form submission when removing a logo
    e.preventDefault()
    e.stopPropagation()

    setLogoPreview(null)
    setRemoveLogo(true)
    if (formRef.current) {
      const logoInput = formRef.current.querySelector('input[name="logo"]') as HTMLInputElement
      if (logoInput) {
        logoInput.value = ""
      }
    }
  }

  // Gestisce l'invio del form
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      // Validazione dei dati
      const formData = new FormData(e.currentTarget)
      const data = {
        name: formData.get("name") as string,
        category: formData.get("category") as string,
        website: (formData.get("website") as string) || "", // Default to empty string if null
        description: (formData.get("description") as string) || "", // Default to empty string if null
      }

      const validationResult = sponsorSchema.safeParse(data)
      if (!validationResult.success) {
        setError(validationResult.error.errors[0].message)
        setIsSubmitting(false)
        return
      }

      // Aggiungi il flag per rimuovere il logo
      if (removeLogo) {
        formData.append("removeLogo", "true")
      }

      // Invia il form
      let result
      if (sponsor?.id) {
        result = await handleUpdateSponsor(sponsor.id, formData)
      } else {
        result = await handleCreateSponsor(formData)
      }

      if (result.success) {
        toast({
          title: sponsor ? "Sponsor aggiornato" : "Sponsor creato",
          description: sponsor
            ? "Lo sponsor è stato aggiornato con successo"
            : "Il nuovo sponsor è stato creato con successo",
        })
        router.push("/admin/sponsors")
        router.refresh()
      } else {
        setError(result.error || "Si è verificato un errore")
        toast({
          title: "Errore",
          description: result.error || "Si è verificato un errore",
          variant: "destructive",
        })
      }
    } catch (err) {
      const errorMessage = "Si è verificato un errore durante il salvataggio dello sponsor"
      setError(errorMessage)
      console.error(err)
      toast({
        title: "Errore",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-md">
      {error && <div className="bg-red-50 p-4 rounded-md text-red-600">{error}</div>}

      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Nome <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            defaultValue={sponsor?.name || ""}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-festival-500 focus:border-festival-500"
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700">
            Categoria <span className="text-red-500">*</span>
          </label>
          <select
            id="category"
            name="category"
            defaultValue={sponsor?.category || ""}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-festival-500 focus:border-festival-500"
          >
            <option value="">Seleziona una categoria</option>
            <option value="main">Main Sponsor</option>
            <option value="gold">Gold Sponsor</option>
            <option value="silver">Silver Sponsor</option>
            <option value="partner">Partner</option>
            <option value="media">Media Partner</option>
            <option value="technical">Partner Tecnici</option>
            <option value="institutional">Enti Istituzionali</option>
          </select>
        </div>

        <div>
          <label htmlFor="website" className="block text-sm font-medium text-gray-700">
            Sito Web <span className="text-gray-400">(opzionale)</span>
          </label>
          <input
            type="url"
            id="website"
            name="website"
            defaultValue={sponsor?.website || ""}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-festival-500 focus:border-festival-500"
            placeholder="https://www.esempio.com"
          />
          <p className="mt-1 text-xs text-gray-500">Lascia vuoto se non disponibile</p>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Descrizione <span className="text-gray-400">(opzionale)</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            defaultValue={sponsor?.description || ""}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-festival-500 focus:border-festival-500"
            placeholder="Descrizione dello sponsor..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Logo <span className="text-gray-400">(opzionale)</span>
          </label>
          <div className="mt-2 flex items-center space-x-4">
            <div className="relative w-32 h-32 border border-gray-300 rounded-md overflow-hidden flex items-center justify-center bg-gray-50">
              {logoPreview && !removeLogo ? (
                <>
                  <Image src={logoPreview || "/placeholder.svg"} alt="Logo preview" fill className="object-contain" />
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <Award className="w-12 h-12 text-gray-400" />
              )}
            </div>

            <div>
              <label
                htmlFor="logo"
                className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-festival-500"
              >
                <span className="flex items-center">
                  <Upload className="w-4 h-4 mr-2" />
                  Carica logo
                </span>
                <input
                  id="logo"
                  name="logo"
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="sr-only"
                />
              </label>
              <p className="mt-1 text-xs text-gray-500">PNG, JPG, GIF fino a 5MB</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Link href="/admin/sponsors">
          <Button type="button" variant="outline">
            Annulla
          </Button>
        </Link>
        <Button type="submit" disabled={isSubmitting} className="bg-festival-500 hover:bg-festival-600">
          {isSubmitting ? "Salvataggio..." : submitButtonText}
        </Button>
      </div>
    </form>
  )
}

