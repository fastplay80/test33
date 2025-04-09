import SimpleHeader from '../components/SimpleHeader';
import SimpleFooter from '../components/SimpleFooter';
import Link from 'next/link';
import Image from 'next/image';

export default function FormazionePage() {
  // Array di corsi formativi (esempio)
  const corsi = [
    {
      id: 1,
      titolo: "Tammorra: tecniche e ritmi",
      descrizione: "Un corso intensivo sulle tecniche tradizionali e i ritmi della tammorra, strumento fondamentale della tradizione musicale cilentana.",
      docente: "Mario Bianchi",
      durata: "2 giornate (14 ore totali)",
      data: "15-16 Ottobre 2024",
      livello: "Base/Intermedio",
      immagine: "/images/corso-placeholder.jpg"
    },
    {
      id: 2,
      titolo: "Canto popolare cilentano",
      descrizione: "Un percorso alla scoperta delle tecniche vocali e delle melodie tipiche del canto popolare cilentano, con approfondimenti sui testi e sulla loro interpretazione.",
      docente: "Laura Verdi",
      durata: "3 giornate (18 ore totali)",
      data: "22-24 Novembre 2024",
      livello: "Tutti i livelli",
      immagine: "/images/corso-placeholder.jpg"
    },
    {
      id: 3,
      titolo: "Chitarra battente",
      descrizione: "Corso dedicato alla chitarra battente, dalle tecniche di base alle più complesse, con focus sui ritmi e gli stili tipici della tradizione cilentana.",
      docente: "Giuseppe Marino",
      durata: "Weekend intensivo (12 ore)",
      data: "7-8 Dicembre 2024",
      livello: "Intermedio/Avanzato",
      immagine: "/images/corso-placeholder.jpg"
    },
    {
      id: 4,
      titolo: "Workshop di etnomusicologia",
      descrizione: "Un seminario teorico-pratico sull'etnomusicologia del Cilento, per comprendere le radici e le evoluzioni della musica tradizionale locale.",
      docente: "Prof. Antonio Rossi",
      durata: "1 giornata (6 ore)",
      data: "14 Novembre 2024",
      livello: "Tutti i livelli",
      immagine: "/images/corso-placeholder.jpg"
    }
  ];

  // Array di testimonianze (esempio)
  const testimonianze = [
    {
      id: 1,
      nome: "Marco F.",
      ruolo: "Musicista",
      testo: "Ho partecipato al corso di tammorra e ho trovato un ambiente stimolante e docenti preparati. Ho appreso tecniche che mi hanno permesso di migliorare notevolmente il mio approccio allo strumento.",
      voto: 5
    },
    {
      id: 2,
      nome: "Giulia R.",
      ruolo: "Studentessa",
      testo: "Il workshop di etnomusicologia è stato illuminante! Ho scoperto aspetti della tradizione musicale cilentana che non conoscevo e che ora posso apprezzare molto di più.",
      voto: 5
    },
    {
      id: 3,
      nome: "Luca M.",
      ruolo: "Cantante",
      testo: "Il corso di canto popolare mi ha aperto un mondo. Ora comprendo meglio le tecniche e le sfumature di questa tradizione vocale così ricca e particolare.",
      voto: 4
    }
  ];

  // Render stelle per le recensioni
  const renderStars = (voto) => {
    return Array(5).fill(0).map((_, index) => (
      <svg 
        key={index} 
        className={`w-5 h-5 ${index < voto ? 'text-yellow-400' : 'text-gray-300'}`} 
        fill="currentColor" 
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SimpleHeader />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Formazione</h1>
            <div className="h-1 w-24 bg-white mb-8"></div>
            
            <div className="max-w-3xl mb-12">
              <p className="text-xl text-white text-opacity-90">
                Il Premio Aniello De Vita organizza corsi, workshop e seminari dedicati alla musica tradizionale cilentana,
                con l'obiettivo di tramandare e valorizzare questo importante patrimonio culturale.
              </p>
            </div>
            
            {/* Corsi in evidenza */}
            <h2 className="text-3xl font-bold text-white mb-6">Corsi in programma</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {corsi.map((corso) => (
                <div 
                  key={corso.id}
                  className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="relative h-48 md:h-56">
                    <Image
                      src={corso.immagine}
                      alt={corso.titolo}
                      layout="fill"
                      objectFit="cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70"></div>
                    <div className="absolute bottom-0 left-0 p-4">
                      <span className="bg-festival-orange text-white text-xs font-bold px-2 py-1 rounded">
                        {corso.livello}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold text-white mb-2">{corso.titolo}</h3>
                    <p className="text-white text-opacity-80 mb-4">{corso.descrizione}</p>
                    
                    <div className="mt-auto space-y-2 text-white text-opacity-90">
                      <p><span className="font-semibold">Docente:</span> {corso.docente}</p>
                      <p><span className="font-semibold">Durata:</span> {corso.durata}</p>
                      <p><span className="font-semibold">Data:</span> {corso.data}</p>
                    </div>
                    
                    <button
                      className="mt-6 bg-white text-festival-orange font-bold py-2 px-6 rounded-full hover:bg-opacity-90 transition-all w-full"
                      onClick={() => alert(`Richiesta informazioni per il corso: ${corso.titolo}`)}
                    >
                      Richiedi informazioni
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Call to Action */}
            <div className="bg-black bg-opacity-30 backdrop-blur-sm rounded-xl p-8 text-center max-w-4xl mx-auto mb-16">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Vuoi proporre un corso o un workshop?</h2>
              <p className="text-white text-opacity-90 mb-6 max-w-2xl mx-auto">
                Se sei un musicista, un docente o un esperto nel campo della musica tradizionale cilentana e vuoi
                proporre un corso o un workshop, contattaci. Siamo sempre aperti a nuove collaborazioni.
              </p>
              <Link
                href="/contatti"
                className="bg-white text-festival-orange font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all inline-block"
              >
                Contattaci
              </Link>
            </div>
            
            {/* Testimonianze */}
            <h2 className="text-3xl font-bold text-white mb-6">Cosa dicono i partecipanti</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonianze.map((testimonianza) => (
                <div 
                  key={testimonianza.id}
                  className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6"
                >
                  <div className="flex items-center mb-4">
                    {renderStars(testimonianza.voto)}
                  </div>
                  
                  <p className="text-white text-opacity-90 mb-4 italic">"{testimonianza.testo}"</p>
                  
                  <div>
                    <p className="text-white font-bold">{testimonianza.nome}</p>
                    <p className="text-white text-opacity-70 text-sm">{testimonianza.ruolo}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Informazioni pratiche */}
        <section className="py-16 bg-black bg-opacity-10">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Informazioni pratiche</h2>
            <div className="h-1 w-16 bg-white mx-auto mb-10"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Location</h3>
                <p className="text-white text-opacity-90 mb-3">
                  I corsi si svolgono presso la sede dell'Associazione Statale 18 ETS a Moio della Civitella (SA),
                  in un ambiente accogliente e attrezzato per le attività formative.
                </p>
                <p className="text-white text-opacity-90">
                  <span className="font-semibold">Indirizzo:</span> Via Municipio 47, 84060 Moio della Civitella (SA)
                </p>
              </div>
              
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Modalità di iscrizione</h3>
                <p className="text-white text-opacity-90 mb-3">
                  Per iscriversi ai corsi è necessario inviare una mail di richiesta all'indirizzo 
                  premioaniellodevita@libero.it specificando il corso di interesse.
                </p>
                <p className="text-white text-opacity-90">
                  I posti sono limitati, si consiglia di prenotare con anticipo.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <SimpleFooter />
    </div>
  );
}
