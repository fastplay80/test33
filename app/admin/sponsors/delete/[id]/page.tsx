import { notFound } from "next/navigation"
import Link from "next/link"
import { requireAuth } from "@/lib/auth"
import { getSponsorById } from "@/lib/sponsors"
import { handleDeleteSponsor } from "@/app/actions/sponsor-actions"
import AdminHeader from "@/components/admin/header"
import { Button } from "@/components/ui/button"

export default async function DeleteSponsorPage({ params }: { params: { id: string } }) {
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
        <h1 className="text-3xl font-bold mb-8">Elimina Sponsor</h1>

        <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold mb-4">Sei sicuro di voler eliminare questo sponsor?</h2>
          <p className="mb-6 text-gray-600">
            Stai per eliminare lo sponsor <strong>{sponsor.name}</strong>. Questa azione non può essere annullata.
          </p>

          <form
            action={async () => {
              "use server"
              await handleDeleteSponsor(params.id)
            }}
          >
            <div className="flex justify-end space-x-4">
              <Link href="/admin/sponsors">
                <Button type="button" variant="outline">
                  Annulla
                </Button>
              </Link>
              <Button type="submit" variant="destructive">
                Elimina
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

