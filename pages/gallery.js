import SimpleHeader from '../components/SimpleHeader';
import SimpleFooter from '../components/SimpleFooter';
import Image from 'next/image';
import { useState } from 'react';

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState(null);
  
  // Array di immagini per esempio (in produzione, queste verrebbero caricate da un database o CMS)
  const images = [
    { id: 1, src: "/images/gallery-placeholder.jpg", title: "Premiazione 2023", description: "Momento della premiazione durante l'edizione 2023" },
    { id: 2, src: "/images/gallery-placeholder.jpg", title: "Esibizione musicale", description: "Esibizione musicale durante la serata finale" },
    { id: 3, src: "/images/gallery-placeholder.jpg", title: "Il pubblico", description: "Il pubblico durante l'evento principale" },
    { id: 4, src: "/images/gallery-placeholder.jpg", title: "Orchestra", description: "L'orchestra che ha accompagnato i finalisti" },
    { id: 5, src: "/images/gallery-placeholder.jpg", title: "Backstage", description: "Momenti di preparazione nel backstage" },
    { id: 6, src: "/images/gallery-placeholder.jpg", title: "Giuria", description: "La giuria durante le valutazioni" },
    { id: 7, src: "/images/gallery-placeholder.jpg", title: "Workshop", description: "Uno dei workshop formativi collaterali" },
    { id: 8, src: "/images/gallery-placeholder.jpg", title: "Incontro con artisti", description: "Incontro tra pubblico e artisti dopo lo spettacolo" },
    { id: 9, src: "/images/gallery-placeholder.jpg", title: "Location", description: "La location che ha ospitato l'evento" },
    { id: 10, src: "/images/gallery-placeholder.jpg", title: "Tradizioni musicali", description: "Esibizione con strumenti della tradizione" },
    { id: 11, src: "/images/gallery-placeholder.jpg", title: "Vincitore 2022", description: "Il vincitore dell'edizione 2022" },
    { id: 12, src: "/images/gallery-placeholder.jpg", title: "Momento celebrativo", description: "Momento celebrativo per Aniello De Vita" }
  ];

  // Funzione per aprire l'immagine a schermo intero
  const openModal = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden'; // Previene lo scroll quando il modal è aperto
  };

  // Funzione per chiudere l'immagine a schermo intero
  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto'; // Ripristina lo scroll
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SimpleHeader />
      
      <main className="flex-1">
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Gallery</h1>
            <div className="h-1 w-24 bg-white mb-8"></div>
            
            <div className="max-w-3xl mb-12">
              <p className="text-xl text-white text-opacity-90">
                Esplora i momenti più significativi delle passate edizioni del Premio Aniello De Vita attraverso la nostra galleria fotografica.
              </p>
            </div>
            
            {/* Filtro per anno (esempio non funzionale) */}
            <div className="flex flex-wrap gap-2 mb-8">
              <button className="bg-white text-festival-orange font-bold py-1.5 px-4 rounded-full">Tutte</button>
              <button className="bg-black bg-opacity-30 text-white font-bold py-1.5 px-4 rounded-full hover:bg-opacity-40">2023</button>
              <button className="bg-black bg-opacity-30 text-white font-bold py-1.5 px-4 rounded-full hover:bg-opacity-40">2022</button>
              <button className="bg-black bg-opacity-30 text-white font-bold py-1.5 px-4 rounded-full hover:bg-opacity-40">2021</button>
              <button className="bg-black bg-opacity-30 text-white font-bold py-1.5 px-4 rounded-full hover:bg-opacity-40">2020</button>
            </div>
            
            {/* Griglia di immagini */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((image) => (
                <div 
                  key={image.id}
                  className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl overflow-hidden cursor-pointer transition-transform hover:scale-105"
                  onClick={() => openModal(image)}
                >
                  <div className="relative aspect-square">
                    <Image
                      src={image.src}
                      alt={image.title}
                      layout="fill"
                      objectFit="cover"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="text-white font-bold">{image.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      {/* Modal per immagine a schermo intero */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-video">
              <Image
                src={selectedImage.src}
                alt={selectedImage.title}
                layout="fill"
                objectFit="contain"
              />
            </div>
            <div className="bg-black bg-opacity-50 p-4 mt-2 rounded-lg">
              <h2 className="text-xl font-bold text-white mb-2">{selectedImage.title}</h2>
              <p className="text-white text-opacity-90">{selectedImage.description}</p>
            </div>
            <button 
              className="absolute top-4 right-4 bg-black bg-opacity-50 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-opacity-70"
              onClick={closeModal}
            >
              &times;
            </button>
          </div>
        </div>
      )}
      
      <SimpleFooter />
    </div>
  );
}
