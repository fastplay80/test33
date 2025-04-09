import SimpleHeader from '../components/SimpleHeader';
import SimpleFooter from '../components/SimpleFooter';
import Link from 'next/link';
import Image from 'next/image';

export default function VincitoriPage() {
  const vincitori = [
    {
      anno: "2023",
      nome: "Marco Rossi",
      categoria: "Musica Tradizionale",
      descrizione: "Premiato per la sua interpretazione innovativa della tarantella cilentana, unendo elementi tradizionali a sonorità contemporanee.",
      immagine: "/images/vincitore-placeholder.jpg"
    },
    {
      anno: "2022",
      nome: "Anna Esposito",
      categoria: "Canto Popolare",
      descrizione: "Premiata per la sua straordinaria voce e la capacità di ridare vita ai canti tradizionali del Cilento con autenticità ed emozione.",
      immagine: "/images/vincitore-placeholder.jpg"
    },
    {
      anno: "2021",
      nome: "Giuseppe Marino",
      categoria: "Strumento Tradizionale",
      descrizione: "Premiato per la sua maestria con la tammorra e il contributo alla preservazione delle tecniche tradizionali di questo strumento.",
      immagine: "/images/vincitore-placeholder.jpg"
    },
    {
      anno: "2020",
      nome: "Lucia Bianchi",
      categoria: "Ricerca e Innovazione",
      descrizione: "Premiata per il suo lavoro di ricerca e documentazione dei canti popolari cilentani a rischio di estinzione.",
      immagine: "/images/vincitore-placeholder.jpg"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <SimpleHeader />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Vincitori</h1>
            <div className="h-1 w-24 bg-white mb-8"></div>
            
            <div className="max-w-3xl">
              <p className="text-xl text-white text-opacity-90 mb-8">
                Scopri i vincitori delle passate edizioni del Premio Aniello De Vita. Artisti che hanno saputo interpretare
                e rinnovare la tradizione musicale cilentana, con talento e passione.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              {vincitori.map((vincitore) => (
                <div 
                  key={vincitore.anno}
                  className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h2 className="text-2xl font-bold text-white">{vincitore.nome}</h2>
                      <span className="bg-white text-festival-orange text-sm font-bold py-1 px-3 rounded-full">
                        {vincitore.anno}
                      </span>
                    </div>
                    
                    <p className="text-white text-opacity-80 mb-4">
                      <span className="font-semibold">Categoria:</span> {vincitore.categoria}
                    </p>
                    
                    <p className="text-white text-opacity-90 mb-4">{vincitore.descrizione}</p>
                    
                    <Link
                      href={`/vincitori/${vincitore.anno.toLowerCase()}`}
                      className="text-white flex items-center hover:underline"
                    >
                      Approfondisci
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
        </section>
        
        {/* Categorie Section */}
        <section className="py-16 bg-black bg-opacity-10">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Categorie</h2>
            <div className="h-1 w-16 bg-white mx-auto mb-10"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6 text-center">
                <h3 className="text-xl font-bold text-white mb-3">Musica Tradizionale</h3>
                <p className="text-white text-opacity-90">
                  Riconoscimento per le migliori interpretazioni e composizioni ispirate alla tradizione musicale cilentana.
                </p>
              </div>
              
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6 text-center">
                <h3 className="text-xl font-bold text-white mb-3">Canto Popolare</h3>
                <p className="text-white text-opacity-90">
                  Premio dedicato alle voci che mantengono viva la tradizione del canto popolare cilentano.
                </p>
              </div>
              
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6 text-center">
                <h3 className="text-xl font-bold text-white mb-3">Strumento Tradizionale</h3>
                <p className="text-white text-opacity-90">
                  Riconoscimento per i musicisti che eccellono negli strumenti della tradizione musicale cilentana.
                </p>
              </div>
              
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6 text-center">
                <h3 className="text-xl font-bold text-white mb-3">Ricerca e Innovazione</h3>
                <p className="text-white text-opacity-90">
                  Premio per i progetti di ricerca, documentazione e innovazione legati alla musica tradizionale.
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
