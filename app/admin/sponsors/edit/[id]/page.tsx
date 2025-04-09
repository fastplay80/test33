import { notFound } from "next/navigation"
import { requireAuth } from "@/lib/auth"
import { getSponsorById } from "@/lib/sponsors"
import AdminHeader from "@/components/admin/header"
import SponsorForm from "@/components/admin/sponsor-form"

export default async function EditSponsorPage({ params }: { params: { id: string } }) {
  // Verifica che l'utente sia autenticato
  await requireAuth()

  // Recupera lo sponsor dal database
  const sponsor = await getSponsorById(params.id)

  // Se lo sponsor non esiste, mostra la pagina 404
  if (!sponsor) {
    notFound()
  }

  return (
    <div>
      <AdminHeader />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Modifica Sponsor</h1>
        <SponsorForm sponsor={sponsor} submitButtonText="Aggiorna Sponsor" />
      </main>
    </div>
  )
}

