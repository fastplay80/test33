import { requireAuth } from "@/lib/auth"
import AdminHeader from "@/components/admin/header"
import SponsorForm from "@/components/admin/sponsor-form"

export default async function NewSponsorPage() {
  // Verifica che l'utente sia autenticato
  await requireAuth()

  return (
    <div>
      <AdminHeader />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Nuovo Sponsor</h1>
        <SponsorForm submitButtonText="Crea Sponsor" />
      </main>
    </div>
  )
}

