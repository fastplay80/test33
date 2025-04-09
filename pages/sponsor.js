import SimpleHeader from '../components/SimpleHeader';
import SimpleFooter from '../components/SimpleFooter';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function SponsorPage() {
  const [activeTab, setActiveTab] = useState('sponsors');
  
  // Array di sponsor (esempio)
  const sponsors = [
    {
      id: 1,
      nome: "Nuovo Imaie",
      categoria: "Istituzionale",
      logo: "/images/sponsor-placeholder.jpg",
      descrizione: "Organizzazione di sostegno e tutela per artisti e interpreti.",
      website: "https://www.nuovoimaie.it"
    },
    {
      id: 2,
      nome: "Regione Campania",
      categoria: "Istituzionale",
      logo: "/images/sponsor-placeholder.jpg",
      descrizione: "Ente territoriale che sostiene iniziative culturali nella regione.",
      website: "https://www.regione.campania.it"
    },
    {
      id: 3,
      nome: "Casa Sanremo",
      categoria: "Partner",
      logo: "/images/sponsor-placeholder.jpg",
      descrizione: "Partner ufficiale del Festival di Sanremo e promotore di eventi musicali.",
      website: "https://www.casasanremo.it"
    },
    {
      id: 4,
      nome: "Comune di Moio della Civitella",
      categoria: "Istituzionale",
      logo: "/images/sponsor-placeholder.jpg",
      descrizione: "Amministrazione comunale che ospita e supporta il Premio.",
      website: "#"
    },
    {
      id: 5,
      nome: "Cilento Music Festival",
      categoria: "Organizzatore",
      logo: "/images/sponsor-placeholder.jpg",
      descrizione: "Festival musicale che produce il Premio Aniello De Vita.",
      website: "#"
    },
    {
      id: 6,
      nome: "Statale 18 ETS",
      categoria: "Organizzatore",
      logo: "/images/sponsor-placeholder.jpg",
      descrizione: "Associazione culturale che collabora all'organizzazione del Premio.",
      website: "#"
    },
    {
      id: 7,
      nome: "Azienda Locale",
      categoria: "Sponsor",
      logo: "/images/sponsor-placeholder.jpg",
      descrizione: "Azienda locale che supporta il Premio Aniello De Vita.",
      website: "#"
    },
    {
      id: 8,
      nome: "Media Partner",
      categoria: "Media",
      logo: "/images/sponsor-placeholder.jpg",
      descrizione: "Media partner ufficiale dell'evento.",
      website: "#"
    }
  ];

  // Raggruppa gli sponsor per categoria
  const sponsorsByCategory = sponsors.reduce((acc, sponsor) => {
    if (!acc[sponsor.categoria]) {
      acc[sponsor.categoria] = [];
    }
    acc[sponsor.categoria].push(sponsor);
    return acc;
  }, {});

  // Informazioni per diventare sponsor
  const sponsorInfo = {
    descrizione: "Diventare sponsor del Premio Aniello De Vita significa associare il proprio nome a un evento culturale di grande rilevanza nel panorama musicale cilentano e contribuire alla valorizzazione e alla diffusione della musica tradizionale.",
    vantaggi: [
      "Visibilità del logo sui materiali promozionali dell'evento",
      "Presenza sul sito web ufficiale e sui social media",
      "Menzione durante la serata finale del Premio",
      "Possibilità di allestire uno stand durante l'evento",
      "Accesso privilegiato agli eventi collaterali",
      "Possibilità di distribuire materiale promozionale"
    ],
    pacchetti: [
      {
        titolo: "Sponsor Gold",
        descrizione: "Massima visibilità e presenza su tutti i materiali promozionali",
        caratteristiche: [
          "Logo in grande evidenza su tutti i materiali promozionali",
          "Banner sul palco durante la serata finale",
          "Menzione durante la presentazione",
          "Presenza sui social media e sul sito web",
          "4 ingressi VIP per la serata finale"
        ]
      },
      {
        titolo: "Sponsor Silver",
        descrizione: "Ottima visibilità su materiali selezionati",
        caratteristiche: [
          "Logo su locandine e programmi",
          "Menzione durante la presentazione",
          "Presenza sul sito web",
          "2 ingressi VIP per la serata finale"
        ]
      },
      {
        titolo: "Sponsor Bronze",
        descrizione: "Visibilità base per piccole aziende",
        caratteristiche: [
          "Logo su programmi e sito web",
          "Menzione sui social media",
          "1 ingresso VIP per la serata finale"
        ]
      }
    ]
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SimpleHeader />
      
      <main className="flex-1">
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Sponsor e Partner</h1>
            <div className="h-1 w-24 bg-white mb-8"></div>
            
            <div className="max-w-3xl mb-12">
              <p className="text-xl text-white text-opacity-90">
                Il Premio Aniello De Vita è realizzato grazie al supporto di importanti sponsor e partner
                istituzionali che condividono la nostra missione di valorizzare e promuovere la musica tradizionale cilentana.
              </p>
            </div>
            
            {/* Tabs */}
            <div className="flex space-x-4 mb-10">
              <button
                className={`px-6 py-2 rounded-full font-bold ${
                  activeTab === 'sponsors'
                    ? 'bg-white text-festival-orange'
                    : 'bg-black bg-opacity-30 text-white hover:bg-opacity-40'
                }`}
                onClick={() => setActiveTab('sponsors')}
              >
                I nostri sponsor
              </button>
              <button
                className={`px-6 py-2 rounded-full font-bold ${
                  activeTab === 'become'
                    ? 'bg-white text-festival-orange'
                    : 'bg-black bg-opacity-30 text-white hover:bg-opacity-40'
                }`}
                onClick={() => setActiveTab('become')}
              >
                Diventa sponsor
              </button>
            </div>
            
            {/* Tab content */}
            {activeTab === 'sponsors' ? (
              <div>
                {/* Sponsors by category */}
                {Object.entries(sponsorsByCategory).map(([category, items]) => (
                  <div key={category} className="mb-16">
                    <h2 className="text-2xl font-bold text-white mb-6">{category}</h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                      {items.map((sponsor) => (
                        <div 
                          key={sponsor.id}
                          className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl overflow-hidden flex flex-col"
                        >
                          <div className="p-4 flex items-center justify-center h-48 bg-white bg-opacity-5">
                            <div className="relative h-32 w-full">
                              <Image
                                src={sponsor.logo}
                                alt={sponsor.nome}
                                layout="fill"
                                objectFit="contain"
                              />
                            </div>
                          </div>
                          <div className="p-4 flex-1 flex flex-col">
                            <h3 className="text-xl font-bold text-white mb-2">{sponsor.nome}</h3>
                            <p className="text-white text-opacity-80 text-sm mb-4 flex-1">{sponsor.descrizione}</p>
                            
                            {sponsor.website && sponsor.website !== "#" && (
                              <a
                                href={sponsor.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white flex items-center hover:underline mt-auto"
                              >
                                Visita il sito
                                <svg
                                  className="w-4 h-4 ml-1"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                {/* Become a sponsor */}
                <div className="max-w-4xl mx-auto">
                  <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-8 mb-10">
                    <h2 className="text-2xl font-bold text-white mb-4">Diventa sponsor</h2>
                    <p className="text-white text-opacity-90 mb-6">
                      {sponsorInfo.descrizione}
                    </p>
                    
                    <h3 className="text-xl font-bold text-white mb-3">Vantaggi</h3>
                    <ul className="list-disc list-inside text-white text-opacity-90 space-y-2 mb-6 ml-4">
                      {sponsorInfo.vantaggi.map((vantaggio, index) => (
                        <li key={index}>{vantaggio}</li>
                      ))}
                    </ul>
                    
                    <div className="text-center mt-8">
                      <Link
                        href="/contatti"
                        className="bg-white text-festival-orange font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all inline-block"
                      >
                        Contattaci per maggiori informazioni
                      </Link>
                    </div>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-white mb-6 text-center">I nostri pacchetti</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    {sponsorInfo.pacchetti.map((pacchetto, index) => (
                      <div 
                        key={index}
                        className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6 flex flex-col"
                      >
                        <h3 className="text-xl font-bold text-white mb-2 text-center">{pacchetto.titolo}</h3>
                        <p className="text-white text-opacity-90 mb-4 text-center">{pacchetto.descrizione}</p>
                        
                        <ul className="list-disc list-inside text-white text-opacity-90 space-y-2 mb-6 ml-4 flex-1">
                          {pacchetto.caratteristiche.map((caratteristica, idx) => (
                            <li key={idx}>{caratteristica}</li>
                          ))}
                        </ul>
                        
                        <div className="text-center mt-auto">
                          <Link
                            href="/contatti"
                            className="bg-white text-festival-orange font-bold py-2 px-6 rounded-full hover:bg-opacity-90 transition-all inline-block"
                          >
                            Richiedi info
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-16 bg-black bg-opacity-10">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Interessato a diventare sponsor?</h2>
            <p className="text-xl text-white text-opacity-90 mb-8 max-w-2xl mx-auto">
              Contattaci per scoprire tutte le opportunità di collaborazione
              e per personalizzare la tua sponsorizzazione.
            </p>
            <Link
              href="/contatti"
              className="bg-white text-festival-orange font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all inline-block"
            >
              Contattaci
            </Link>
          </div>
        </section>
      </main>
      
      <SimpleFooter />
    </div>
  );
}
