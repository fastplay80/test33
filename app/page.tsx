"use client"
import Link from "next/link"
import Image from "next/image"
import { Calendar, Music, Camera, Video, GraduationCap, Mail } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <svg className="w-full h-full text-black text-opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,0 L100,0 L100,100 L0,100 Z" fill="currentColor" />
            <path d="M0,50 C25,30 75,70 100,50 L100,100 L0,100 Z" fill="currentColor" />
          </svg>
        </div>

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6">PREMIO ANIELLO DE VITA</h1>
            <div className="h-1 w-24 bg-white mb-8"></div>
            <p className="text-xl md:text-2xl text-white text-opacity-90 mb-8 max-w-2xl">
              Ideato da Lillo De Marco e prodotto da Cilento Music Festival. Un riconoscimento dedicato alla memoria del
              maestro della musica tradizionale cilentana.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/download/modulo-iscrizione"
                className="bg-white text-[#F44321] font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all text-lg"
                style={{ color: "#F44321" }}
              >
                Iscrizione
              </Link>
              <Link
                href="/vincitori"
                className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:bg-opacity-10 transition-all text-lg"
              >
                Vincitori
              </Link>
            </div>

            {/* Date badge */}
            <div className="mt-12 inline-block bg-black bg-opacity-30 backdrop-blur-sm rounded-full px-6 py-3 text-white">
              <span className="font-bold">EDIZIONE 2024</span> • <span>CILENTO, ITALIA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Aniello De Vita Section */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white">Aniello De Vita</h2>
            <div className="h-1 w-16 bg-white mt-2"></div>
          </div>
          <Link href="/aniello-de-vita" className="text-white mt-4 md:mt-0 flex items-center hover:underline">
            Biografia completa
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

        <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <div className="relative aspect-square overflow-hidden rounded-xl">
                <Image
                  src="/images/aniello-de-vita.png"
                  alt="Aniello De Vita"
                  width={400}
                  height={400}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            <div className="md:col-span-2">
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

              <Link
                href="/aniello-de-vita"
                className="bg-white text-[#F44321] font-bold py-2 px-6 rounded-full hover:bg-opacity-90 transition-all inline-block mt-4"
                style={{ color: "#F44321" }}
              >
                Scopri di più
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Edizioni Section */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white">Edizioni</h2>
            <div className="h-1 w-16 bg-white mt-2"></div>
          </div>
          <Link href="/edizioni" className="text-white mt-4 md:mt-0 flex items-center hover:underline">
            Tutte le edizioni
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-white" />
              <h3 className="text-xl font-bold text-white">Edizione 2023</h3>
            </div>
            <p className="text-white text-opacity-80 mb-4">
              Informazioni sull'edizione 2023 del Premio Aniello De Vita, vincitori, eventi e momenti salienti.
            </p>
            <Link href="/edizioni/2023" className="text-white flex items-center hover:underline">
              Dettagli edizione 2023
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

          <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-white" />
              <h3 className="text-xl font-bold text-white">Edizione 2024</h3>
            </div>
            <p className="text-white text-opacity-80 mb-4">
              Informazioni sull'edizione 2024 del Premio Aniello De Vita, regolamento, iscrizioni e programma.
            </p>
            <Link href="/edizioni/2024" className="text-white flex items-center hover:underline">
              Dettagli edizione 2024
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
      </section>

      {/* Vincitori Section */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white">Vincitori</h2>
            <div className="h-1 w-16 bg-white mt-2"></div>
          </div>
          <Link href="/vincitori" className="text-white mt-4 md:mt-0 flex items-center hover:underline">
            Tutti i vincitori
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Music className="w-5 h-5 text-white" />
              <h3 className="text-xl font-bold text-white">Vincitori 2023</h3>
            </div>
            <p className="text-white text-opacity-80 mb-4">
              Esplora la galleria fotografica e scopri i vincitori dell'edizione 2023 del Premio Aniello De Vita, con
              immagini delle premiazioni e delle esibizioni.
            </p>
            <Link href="/vincitori/2023" className="text-white flex items-center hover:underline">
              Scopri i vincitori 2023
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

          <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Music className="w-5 h-5 text-white" />
              <h3 className="text-xl font-bold text-white">Vincitori 2024</h3>
            </div>
            <p className="text-white text-opacity-80 mb-4">
              Elenco dei vincitori dell'edizione 2024 del Premio Aniello De Vita.
            </p>
            <Link href="/vincitori/2024" className="text-white flex items-center hover:underline">
              Scopri i vincitori 2024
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
      </section>

      {/* Newsletter Signup */}
      <section className="container mx-auto px-4 mt-16">
        <div className="bg-black bg-opacity-30 backdrop-blur-sm rounded-xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-4">Resta Aggiornato</h2>
            <p className="text-white text-opacity-80 mb-8 text-lg">
              Iscriviti alla nostra newsletter per ricevere aggiornamenti sul Premio Aniello De Vita, eventi e novità.
            </p>

            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="La tua email"
                className="flex-1 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
                required
              />
              <button
                type="submit"
                className="bg-white text-[#F44321] font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all"
                style={{ color: "#F44321" }}
              >
                Iscriviti
              </button>
            </form>

            <p className="text-white text-opacity-60 text-sm mt-4">
              Iscrivendoti accetti la nostra politica sulla privacy. Non condivideremo mai i tuoi dati.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
