import Link from "next/link"
import Image from "next/image"
import { requireAuth } from "@/lib/auth"
import { getSponsors } from "@/lib/sponsors"
import AdminHeader from "@/components/admin/header"
import { Button } from "@/components/ui/button"
import { PlusCircle, Edit, Trash2, Award } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function AdminSponsorsPage() {
  // Verifica che l'utente sia autenticato
  await requireAuth()

  // Recupera tutti gli sponsor
  const sponsors = await getSponsors()

  // Raggruppa gli sponsor per categoria
  const sponsorsByCategory = sponsors.reduce(
    (acc, sponsor) => {
      if (!acc[sponsor.category]) {
        acc[sponsor.category] = []
      }
      acc[sponsor.category].push(sponsor)
      return acc
    },
    {} as Record<string, typeof sponsors>,
  )

  // Ordine delle categorie
  const categoryOrder = ["main", "gold", "silver", "partner", "media", "technical", "institutional"]

  // Nomi delle categorie
  const categoryNames = {
    main: "Main Sponsor",
    gold: "Gold Sponsor",
    silver: "Silver Sponsor",
    partner: "Partner",
    media: "Media Partner",
    technical: "Partner Tecnici",
    institutional: "Enti Istituzionali",
  }

  return (
    <div>
      <AdminHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Gestione Sponsor</h1>
          <Link href="/admin/sponsors/new">
            <Button className="flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              Nuovo Sponsor
            </Button>
          </Link>
        </div>

        {sponsors.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow text-center">
            <Award className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold mb-2">Nessuno sponsor presente</h2>
            <p className="text-gray-500 mb-6">Aggiungi il tuo primo sponsor per visualizzarlo qui.</p>
            <Link href="/admin/sponsors/new">
              <Button>Aggiungi Sponsor</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {categoryOrder.map((category) => {
              if (!sponsorsByCategory[category] || sponsorsByCategory[category].length === 0) {
                return null
              }

              return (
                <div key={category} className="bg-white rounded-lg shadow overflow-hidden">
                  <div className="bg-gray-50 px-6 py-4 border-b">
                    <h2 className="text-lg font-medium">{categoryNames[category as keyof typeof categoryNames]}</h2>
                  </div>
                  <div className="divide-y">
                    {sponsorsByCategory[category].map((sponsor) => (
                      <div key={sponsor.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
                        <div className="flex items-center space-x-4">
                          <div className="relative w-12 h-12 flex-shrink-0">
                            {sponsor.logo ? (
                              <Image
                                src={sponsor.logo || "/placeholder.svg"}
                                alt={sponsor.name}
                                fill
                                className="object-contain"
                              />
                            ) : (
                              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                                <span className="text-gray-400 font-medium">{sponsor.name.charAt(0)}</span>
                              </div>
                            )}
                          </div>
                          <div>
                            <h3 className="font-medium">{sponsor.name}</h3>
                            {sponsor.website && (
                              <a
                                href={sponsor.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-blue-600 hover:underline"
                              >
                                {sponsor.website}
                              </a>
                            )}
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Link href={`/admin/sponsors/edit/${sponsor.id}`}>
                            <Button variant="outline" size="sm" className="flex items-center gap-1">
                              <Edit className="w-4 h-4" />
                              Modifica
                            </Button>
                          </Link>
                          <Link href={`/admin/sponsors/delete/${sponsor.id}`}>
                            <Button variant="destructive" size="sm" className="flex items-center gap-1">
                              <Trash2 className="w-4 h-4" />
                              Elimina
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}

