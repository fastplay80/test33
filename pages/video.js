import SimpleHeader from '../components/SimpleHeader';
import SimpleFooter from '../components/SimpleFooter';
import { useState } from 'react';

export default function VideoPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Array di video per esempio
  const videos = [
    { 
      id: 1, 
      title: "Registrazione Edizione 2023", 
      description: "Registrazione completa della serata finale dell'edizione 2023 del Premio Aniello De Vita.",
      thumbnail: "/images/video-placeholder.jpg",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      category: "edizioni",
      year: "2023"
    },
    { 
      id: 2, 
      title: "Intervista al Vincitore 2023", 
      description: "Intervista esclusiva al vincitore dell'edizione 2023.",
      thumbnail: "/images/video-placeholder.jpg",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      category: "interviste",
      year: "2023"
    },
    { 
      id: 3, 
      title: "Backstage Edizione 2022", 
      description: "Dietro le quinte dell'edizione 2022, con interviste ai partecipanti.",
      thumbnail: "/images/video-placeholder.jpg",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      category: "backstage",
      year: "2022"
    },
    { 
      id: 4, 
      title: "Documentario su Aniello De Vita", 
      description: "Documentario sulla vita e l'opera di Aniello De Vita, con interviste e materiali d'archivio.",
      thumbnail: "/images/video-placeholder.jpg",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      category: "documentari",
      year: "2021"
    },
    { 
      id: 5, 
      title: "Esibizione del Vincitore 2022", 
      description: "Esibizione completa del vincitore dell'edizione 2022.",
      thumbnail: "/images/video-placeholder.jpg",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      category: "esibizioni",
      year: "2022"
    },
    { 
      id: 6, 
      title: "Registrazione Edizione 2022", 
      description: "Registrazione completa della serata finale dell'edizione 2022.",
      thumbnail: "/images/video-placeholder.jpg",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      category: "edizioni",
      year: "2022"
    }
  ];

  // Filtra i video in base alla categoria selezionata
  const filteredVideos = selectedCategory === 'all' 
    ? videos 
    : videos.filter(video => video.category === selectedCategory);

  return (
    <div className="flex flex-col min-h-screen">
      <SimpleHeader />
      
      <main className="flex-1">
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Video</h1>
            <div className="h-1 w-24 bg-white mb-8"></div>
            
            <div className="max-w-3xl mb-12">
              <p className="text-xl text-white text-opacity-90">
                Esplora la raccolta video del Premio Aniello De Vita: registrazioni delle edizioni passate, interviste, 
                backstage e momenti salienti degli eventi.
              </p>
            </div>
            
            {/* Filtri per categoria */}
            <div className="flex flex-wrap gap-2 mb-8">
              <button 
                className={`font-bold py-1.5 px-4 rounded-full ${selectedCategory === 'all' ? 'bg-white text-festival-orange' : 'bg-black bg-opacity-30 text-white hover:bg-opacity-40'}`}
                onClick={() => setSelectedCategory('all')}
              >
                Tutti
              </button>
              <button 
                className={`font-bold py-1.5 px-4 rounded-full ${selectedCategory === 'edizioni' ? 'bg-white text-festival-orange' : 'bg-black bg-opacity-30 text-white hover:bg-opacity-40'}`}
                onClick={() => setSelectedCategory('edizioni')}
              >
                Edizioni
              </button>
              <button 
                className={`font-bold py-1.5 px-4 rounded-full ${selectedCategory === 'interviste' ? 'bg-white text-festival-orange' : 'bg-black bg-opacity-30 text-white hover:bg-opacity-40'}`}
                onClick={() => setSelectedCategory('interviste')}
              >
                Interviste
              </button>
              <button 
                className={`font-bold py-1.5 px-4 rounded-full ${selectedCategory === 'backstage' ? 'bg-white text-festival-orange' : 'bg-black bg-opacity-30 text-white hover:bg-opacity-40'}`}
                onClick={() => setSelectedCategory('backstage')}
              >
                Backstage
              </button>
              <button 
                className={`font-bold py-1.5 px-4 rounded-full ${selectedCategory === 'documentari' ? 'bg-white text-festival-orange' : 'bg-black bg-opacity-30 text-white hover:bg-opacity-40'}`}
                onClick={() => setSelectedCategory('documentari')}
              >
                Documentari
              </button>
              <button 
                className={`font-bold py-1.5 px-4 rounded-full ${selectedCategory === 'esibizioni' ? 'bg-white text-festival-orange' : 'bg-black bg-opacity-30 text-white hover:bg-opacity-40'}`}
                onClick={() => setSelectedCategory('esibizioni')}
              >
                Esibizioni
              </button>
            </div>
            
            {/* Griglia di video */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video) => (
                <div 
                  key={video.id}
                  className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl overflow-hidden"
                >
                  <div className="relative aspect-video">
                    <iframe
                      src={video.embedUrl}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full border-0"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-white">{video.title}</h3>
                      <span className="bg-white text-festival-orange text-xs font-bold py-1 px-2 rounded-full">
                        {video.year}
                      </span>
                    </div>
                    <p className="text-white text-opacity-80 text-sm">{video.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Messaggio se non ci sono video nella categoria selezionata */}
            {filteredVideos.length === 0 && (
              <div className="text-center py-12">
                <p className="text-white text-opacity-80 text-lg">
                  Nessun video disponibile per questa categoria.
                </p>
              </div>
            )}
          </div>
        </section>
        
        {/* Call to Action per il canale YouTube */}
        <section className="py-16 bg-black bg-opacity-10">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Seguici su YouTube</h2>
            <p className="text-xl text-white text-opacity-90 mb-8 max-w-2xl mx-auto">
              Iscriviti al nostro canale YouTube per non perdere nessun video del Premio Aniello De Vita
              e rimanere aggiornato sulle prossime pubblicazioni.
            </p>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-festival-orange font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all inline-flex items-center"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 mr-2 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Visita il canale YouTube
            </a>
          </div>
        </section>
      </main>
      
      <SimpleFooter />
    </div>
  );
}
