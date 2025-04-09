import SimpleHeader from '../components/SimpleHeader';
import SimpleFooter from '../components/SimpleFooter';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function EventiPage() {
  const [filtroAnno, setFiltroAnno] = useState('all');
  
  // Array di eventi passati e futuri (esempio)
  const eventi = [
    {
      id: 1,
      titolo: "Premio Aniello De Vita 2024",
      descrizione: "Serata finale del Premio Aniello De Vita 2024 con esibizione dei finalisti e premiazione dei vincitori.",
      data: "27 Dicembre 2024",
      ora: "20:30",
      luogo: "Sala Misericordia, Moio della Civitella (SA)",
      immagine: "/images/evento-placeholder.jpg",
      anno: "2024",
      tipo: "futuro",
      link: "/eventi/premio-2024"
    },
    {
      id: 2,
      titolo: "Workshop di Tammorra",
      descrizione: "Workshop intensivo sulle tecniche tradizionali della tammorra, con un focus sui ritmi del Cilento.",
      data: "15 Ottobre 2024",
      ora: "09:00 - 18:00",
      luogo: "Sede Ass. Statale 18, Moio della Civitella (SA)",
      immagine: "/images/evento-placeholder.jpg",
      anno: "2024",
      tipo: "futuro",
      link: "/formazione"
    },
    {
      id: 3,
      titolo: "Concerto dei vincitori 2023",
      descrizione: "Concerto speciale con i vincitori dell'edizione 2023 del Premio Aniello De Vita.",
      data: "15 Agosto 2024",
      ora: "21:00",
      luogo: "Piazza Municipio, Moio della Civitella (SA)",
      immagine: "/images/evento-placeholder.jpg",
      anno: "2024",
      tipo: "futuro",
      link: "/eventi/concerto-2024"
    },
    {
      id: 4,
      titolo: "Premio Aniello De Vita 2023",
      descrizione: "Serata finale dell'edizione 2023 del Premio, con esibizioni dei finalisti e premiazione.",
      data: "27 Dicembre 2023",
      ora: "20:30",
      luogo: "Sala Misericordia, Moio della Civitella (SA)",
      immagine: "/images/evento-placeholder.jpg",
      anno: "2023",
      tipo: "passato",
      link: "/eventi/premio-2023"
    },
    {
      id: 5,
      titolo: "Seminario sulla musica tradizionale",
      descrizione: "Seminario teorico-pratico sulla storia e l'evoluzione della musica tradizionale cilentana.",
      data: "18 Novembre 2023",
      ora: "16:00 - 19:00",
      luogo: "Biblioteca Comunale, Moio della Civitella (SA)",
      immagine: "/images/evento-placeholder.jpg",
      anno: "2023",
      tipo: "passato",
      link: "/eventi/seminario-2023"
    },
    {
      id: 6,
      titolo: "Premio Aniello De Vita 2022",
      descrizione: "Serata finale dell'edizione 2022 del Premio, con esibizioni dei finalisti e premiazione.",
      data: "27 Dicembre 2022",
      ora: "20:30",
      luogo: "Sala Misericordia, Moio della Civitella (SA)",
      immagine: "/images/evento-placeholder.jpg",
      anno: "2022",
      tipo: "passato",
      link: "/eventi/premio-2022"
    }
  ];

  // Filtra gli eventi in base all'anno selezionato
  const eventiFiltered = filtroAnno === 'all' 
    ? eventi 
    : eventi.filter(evento => evento.anno === filtroAnno);
  
  // Separa gli eventi futuri e passati per visualizzarli in sezioni diverse
  const eventiFuturi = eventiFiltered.filter(evento => evento.tipo === 'futuro');
  const eventiPassati = eventiFiltered.filter(evento => evento.tipo === 'passato');

  // Formatta la data in modo leggibile
  const formattaData = (dataString) => {
    const parti = dataString.split(' ');
    return (
      <span>
        <span className="text-white font-bold">{parti[0]}</span>
        <span className="text-white text-opacity-80"> {parti[1]} {parti[2]}</span>
      </span>
    );
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SimpleHeader />
      
      <main className="flex-1">
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Eventi</h1>
            <div className="h-1 w-24 bg-white mb-8"></div>
            
            <div className="max-w-3xl mb-12">
              <p className="text-xl text-white text-opacity-90">
                Scopri tutti gli eventi organizzati nell'ambito del Premio Aniello De Vita: 
                serate di premiazione, concerti, workshop, seminari e molto altro.
              </p>
            </div>
            
            {/* Filtri per anno */}
            <div className="flex flex-wrap gap-2 mb-12">
              <button 
                className={`font-bold py-1.5 px-4 rounded-full ${filtroAnno === 'all' ? 'bg-white text-festival-orange' : 'bg-black bg-opacity-30 text-white hover:bg-opacity-40'}`}
                onClick={() => setFiltroAnno('all')}
              >
                Tutti gli anni
              </button>
              <button 
                className={`font-bold py-1.5 px-4 rounded-full ${filtroAnno === '2024' ? 'bg-white text-festival-orange' : 'bg-black bg-opacity-30 text-white hover:bg-opacity-40'}`}
                onClick={() => setFiltroAnno('2024')}
              >
                2024
              </button>
              <button 
                className={`font-bold py-1.5 px-4 rounded-full ${filtroAnno === '2023' ? 'bg-white text-festival-orange' : 'bg-black bg-opacity-30 text-white hover:bg-opacity-40'}`}
                onClick={() => setFiltroAnno('2023')}
              >
                2023
              </button>
              <button 
                className={`font-bold py-1.5 px-4 rounded-full ${filtroAnno === '2022' ? 'bg-white text-festival-orange' : 'bg-black bg-opacity-30 text-white hover:bg-opacity-40'}`}
                onClick={() => setFiltroAnno('2022')}
              >
                2022
              </button>
            </div>
            
            {/* Eventi futuri */}
            {eventiFuturi.length > 0 && (
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                  Eventi in programma
                </h2>
                
                <div className="space-y-6">
                  {eventiFuturi.map((evento) => (
                    <div 
                      key={evento.id}
                      className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl overflow-hidden"
                    >
                      <div className="md:flex">
                        <div className="md:w-1/3">
                          <div className="relative h-48 md:h-full">
                            <Image
                              src={evento.immagine}
                              alt={evento.titolo}
                              layout="fill"
                              objectFit="cover"
                            />
                          </div>
                        </div>
                        <div className="p-6 md:w-2/3">
                          <div className="flex flex-wrap justify-between items-start mb-3">
                            <h3 className="text-2xl font-bold text-white mr-4">{evento.titolo}</h3>
                            <div className="text-right">
                              {formattaData(evento.data)}
                            </div>
                          </div>
                          <p className="text-white text-opacity-90 mb-4">{evento.descrizione}</p>
                          
                          <div className="space-y-1 mb-4">
                            <p className="text-white text-opacity-80">
                              <span className="font-semibold">Orario:</span> {evento.ora}
                            </p>
                            <p className="text-white text-opacity-80">
                              <span className="font-semibold">Luogo:</span> {evento.luogo}
                            </p>
                          </div>
                          
                          <Link
                            href={evento.link}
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
            )}
            
            {/* Eventi passati */}
            {eventiPassati.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <span className="inline-block w-3 h-3 bg-gray-400 rounded-full mr-2"></span>
                  Eventi passati
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {eventiPassati.map((evento) => (
                    <div 
                      key={evento.id}
                      className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl overflow-hidden"
                    >
                      <div className="relative h-48">
                        <Image
                          src={evento.immagine}
                          alt={evento.titolo}
                          layout="fill"
                          objectFit="cover"
                        />
                        <div className="absolute top-0 right-0 bg-black bg-opacity-60 px-3 py-1 m-2 rounded text-white text-sm">
                          {evento.data}
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="text-xl font-bold text-white mb-2">{evento.titolo}</h3>
                        <p className="text-white text-opacity-80 text-sm mb-4">{evento.luogo}</p>
                        <Link
                          href={evento.link}
                          className="text-white flex items-center hover:underline"
                        >
                          Galleria fotografica
                          <svg
                            className="w-4 h-4 ml-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Nessun evento trovato */}
            {eventiFiltered.length === 0 && (
              <div className="text-center py-16">
                <p className="text-white text-opacity-80 text-lg">
                  Nessun evento trovato per l'anno selezionato.
                </p>
              </div>
            )}
          </div>
        </section>
        
        {/* Proponi un evento */}
        <section className="py-16 bg-black bg-opacity-10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-8">
              <h2 className="text-3xl font-bold text-white mb-4 text-center">Vuoi proporre un evento?</h2>
              <p className="text-white text-opacity-90 mb-6 text-center">
                Sei un'associazione, un musicista o un organizzatore di eventi legati alla musica tradizionale cilentana?
                Contattaci per proporre una collaborazione nell'ambito del Premio Aniello De Vita.
              </p>
              
              <div className="text-center">
                <Link
                  href="/contatti"
                  className="bg-white text-festival-orange font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all inline-block"
                >
                  Contattaci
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
