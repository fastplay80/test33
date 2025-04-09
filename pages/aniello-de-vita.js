import SimpleHeader from '../components/SimpleHeader';
import SimpleFooter from '../components/SimpleFooter';
import Link from 'next/link';
import Image from 'next/image';

export default function AnielloDeVitaPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SimpleHeader />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Aniello De Vita</h1>
            <div className="h-1 w-24 bg-white mb-8"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <div className="bg-black bg-opacity-20 rounded-xl p-4">
                  <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                    <Image
                      src="/images/aniello-de-vita.png"
                      alt="Aniello De Vita"
                      layout="fill"
                      objectFit="cover"
                    />
                  </div>
                </div>
              </div>
              
              <div className="md:col-span-2">
                <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                  <h2 className="text-2xl font-bold text-white mb-4">Biografia</h2>
                  <div className="h-1 w-16 bg-white mb-6"></div>
                  <p className="text-white text-opacity-90 mb-4">
                    Aniello De Vita è stato un maestro della musica tradizionale cilentana, con oltre 30 anni di carriera
                    dedicati alla preservazione e innovazione delle melodie folkloristiche della regione. La sua padronanza
                    della tammorra e della chitarra battente lo ha reso uno dei più importanti esponenti della musica
                    popolare del Sud Italia.
                  </p>
                  
                  <p className="text-white text-opacity-90 mb-4">
                    Nato e cresciuto nel cuore del Cilento, ha dedicato la sua vita alla preservazione e alla diffusione del
                    patrimonio musicale della sua terra. Cantautore, musicista e ricercatore, Aniello ha raccolto e
                    interpretato numerosi canti popolari del Cilento, contribuendo in modo significativo alla conservazione
                    di melodie e testi che rischiavano di andare perduti.
                  </p>
                  
                  <p className="text-white text-opacity-90 mb-4">
                    La sua carriera è stata caratterizzata da un impegno costante nella promozione della cultura musicale cilentana,
                    attraverso concerti, workshop, e collaborazioni con altri artisti. Ha contribuito a far conoscere la ricchezza 
                    delle tradizioni musicali del Cilento in Italia e all'estero.
                  </p>
                  
                  <p className="text-white text-opacity-90 mb-4">
                    Il Premio Aniello De Vita è stato istituito per onorare la sua memoria e per continuare la sua missione di 
                    preservazione e diffusione della musica tradizionale cilentana, sostenendo nuovi talenti e promuovendo 
                    iniziative culturali legate al territorio.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Legacy Section */}
        <section className="py-16 bg-black bg-opacity-10">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Eredità Musicale</h2>
            <div className="h-1 w-16 bg-white mx-auto mb-10"></div>
            
            <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6 max-w-4xl mx-auto">
              <p className="text-white text-opacity-90 mb-4">
                L'eredità musicale di Aniello De Vita vive attraverso il Premio a lui dedicato e nelle numerose registrazioni
                e composizioni che ha lasciato. Le sue interpretazioni dei canti tradizionali cilentani continuano a ispirare
                nuove generazioni di musicisti e appassionati della musica popolare.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Contributi principali</h3>
                  <ul className="list-disc list-inside text-white text-opacity-90 space-y-2 ml-4">
                    <li>Riscoperta e conservazione di canti tradizionali cilentani</li>
                    <li>Innovazione negli arrangiamenti della musica popolare</li>
                    <li>Didattica degli strumenti tradizionali come la tammorra</li>
                    <li>Creazione di un vasto repertorio di composizioni originali</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Riconoscimenti</h3>
                  <ul className="list-disc list-inside text-white text-opacity-90 space-y-2 ml-4">
                    <li>Premio alla carriera per la musica tradizionale</li>
                    <li>Riconoscimento per il contributo alla cultura popolare</li>
                    <li>Menzioni d'onore per la ricerca etnomusicologica</li>
                    <li>Cittadinanze onorarie in diversi comuni del Cilento</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <SimpleFooter />
    </div>
  );
}
