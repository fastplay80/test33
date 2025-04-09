import SimpleHeader from '../components/SimpleHeader';
import SimpleFooter from '../components/SimpleFooter';
import Link from 'next/link';

export default function EdizioniPage() {
  const edizioni = [
    {
      anno: "2024",
      titolo: "Edizione 2024",
      descrizione: "L'edizione 2024 del Premio Aniello De Vita si terrà presso la Sala \"Misericordia\" del Comune di Moio Della Civitella il 27 Dicembre 2024.",
      iscrizioni: "Aperte fino al 15 Novembre 2024",
      link: "/edizioni/2024"
    },
    {
      anno: "2023",
      titolo: "Edizione 2023",
      descrizione: "L'edizione 2023 ha visto la partecipazione di numerosi artisti provenienti da tutta Italia, con esibizioni di alto livello e momenti di grande emozione.",
      vincitore: "Marco Rossi",
      link: "/edizioni/2023"
    },
    {
      anno: "2022",
      titolo: "Edizione 2022",
      descrizione: "L'edizione 2022 è stata caratterizzata da un forte legame con la tradizione musicale cilentana, con particolare attenzione alle nuove interpretazioni dei canti popolari.",
      vincitore: "Anna Esposito",
      link: "/edizioni/2022"
    },
    {
      anno: "2021",
      titolo: "Edizione 2021",
      descrizione: "Nonostante le difficoltà legate alla pandemia, l'edizione 2021 si è svolta in forma ridotta ma con grande partecipazione emotiva, celebrando la ripresa delle attività culturali.",
      vincitore: "Giuseppe Marino",
      link: "/edizioni/2021"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <SimpleHeader />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Edizioni</h1>
            <div className="h-1 w-24 bg-white mb-8"></div>
            
            <div className="max-w-3xl">
              <p className="text-xl text-white text-opacity-90 mb-8">
                Il Premio Aniello De Vita si svolge annualmente e celebra la musica tradizionale cilentana attraverso
                esibizioni, premiazioni e momenti di condivisione culturale. Scopri tutte le edizioni del Premio.
              </p>
            </div>
            
            <div className="space-y-8 mt-12">
              {edizioni.map((edizione) => (
                <div 
                  key={edizione.anno}
                  className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6 border-l-4 border-white"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-2">{edizione.titolo}</h2>
                      <p className="text-white text-opacity-90 mb-3">{edizione.descrizione}</p>
                      
                      {edizione.iscrizioni && (
                        <p className="text-white text-opacity-80 mb-3">
                          <span className="font-semibold">Iscrizioni:</span> {edizione.iscrizioni}
                        </p>
                      )}
                      
                      {edizione.vincitore && (
                        <p className="text-white text-opacity-80 mb-3">
                          <span className="font-semibold">Vincitore:</span> {edizione.vincitore}
                        </p>
                      )}
                    </div>
                    
                    <div className="mt-4 md:mt-0">
                      <Link
                        href={edizione.link}
                        className="bg-white text-festival-orange font-bold py-2 px-6 rounded-full hover:bg-opacity-90 transition-all inline-block"
                      >
                        Dettagli
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Regolamento Section */}
        <section className="py-16 bg-black bg-opacity-10">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Regolamento</h2>
            <div className="h-1 w-16 bg-white mx-auto mb-10"></div>
            
            <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6 max-w-4xl mx-auto">
              <p className="text-white text-opacity-90 mb-4">
                Il Premio Aniello De Vita è aperto a tutti i musicisti e interpreti della musica tradizionale cilentana.
                La partecipazione è soggetta al regolamento ufficiale, che definisce le modalità di iscrizione, le categorie
                di concorso e i criteri di valutazione.
              </p>
              
              <div className="mt-8 text-center">
                <Link
                  href="/download/regolamento"
                  className="bg-white text-festival-orange font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all inline-block"
                >
                  Scarica il Regolamento
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <SimpleFooter />
    </div>
  );
}
