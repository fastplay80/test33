import Link from "next/link"
import { Calendar, Clock, MapPin, Users, Music, Coffee } from "lucide-react"

export default function EventoDicembre2024Page() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link href="/eventi" className="text-white hover:underline flex items-center gap-2 mb-4">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="rotate-180"
            >
              <path
                d="M6 12L10 8L6 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Torna agli eventi
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 text-white">Premio ANIELLO DE VITA</h1>

          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2 bg-black bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2 text-white">
              <Calendar className="w-4 h-4" />
              <span>27 Dicembre 2024</span>
            </div>
            <div className="flex items-center gap-2 bg-black bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2 text-white">
              <MapPin className="w-4 h-4" />
              <span>Sala "Misericordia", Moio Della Civitella</span>
            </div>
          </div>

          <div className="h-1 w-24 bg-white mb-8"></div>
        </div>

        {/* Locandina dell'evento */}
        <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Immagine%20WhatsApp%202024-12-24%20ore%2017.01.29_c617a08f.jpg-SCaSDHNNvJAJ8cXPTAfa6k8iTgbhdx.jpeg"
            alt="Locandina Premio Aniello De Vita 2024"
            className="w-full h-auto"
          />
        </div>

        <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Programma dell'Evento</h2>

          <div className="space-y-8">
            {/* Sezione Saluti */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-white" />
                <h3 className="text-xl font-bold text-white">Ore 15.00</h3>
              </div>

              <div className="ml-8">
                <div className="flex items-start gap-3 mb-4">
                  <Users className="w-5 h-5 text-white mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold text-white">Saluti Istituzionali</h4>
                    <ul className="mt-2 space-y-2 text-white text-opacity-90">
                      <li>• Enrico Gnarra - Sindaco</li>
                      <li>• Don Ronel</li>
                      <li>• Antonio Bruno - Presidente Consac infrastrutture</li>
                      <li>• Massimo Trotta - Presidente Club per Unesco Elea</li>
                      <li>• Mimi Nicoletti - Campus Mediterraneo</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Interventi */}
            <div className="ml-8 space-y-6">
              <div className="flex items-start gap-3">
                <Music className="w-5 h-5 text-white mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-white">Lillo De Marco</h4>
                  <p className="text-white text-opacity-80">La canzone cilentana (IPIC)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Music className="w-5 h-5 text-white mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-white">Angelo Loia</h4>
                  <p className="text-white text-opacity-80">Aniello De Vita. Premio e valore della sua canzone</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Music className="w-5 h-5 text-white mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-white">Leopoldo Lombardi</h4>
                  <p className="text-white text-opacity-80">Diritto d'autore e il musicista nell'era digitale</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Music className="w-5 h-5 text-white mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-white">Michele Pecora</h4>
                  <p className="text-white text-opacity-80">La canzone d'autore</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Music className="w-5 h-5 text-white mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-white">Peppe Cirillo</h4>
                  <p className="text-white text-opacity-80">
                    La canzone d'autore della scuola romana, genovese, napoletana e menzione alla cilentana
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Music className="w-5 h-5 text-white mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-white">Andrea Miccichè</h4>
                  <p className="text-white text-opacity-80">Saluti presidente nuovo IMAIE</p>
                </div>
              </div>
            </div>

            {/* Aperitivo */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-white" />
                <h3 className="text-xl font-bold text-white">Ore 18.00</h3>
              </div>

              <div className="ml-8">
                <div className="flex items-start gap-3">
                  <Coffee className="w-5 h-5 text-white mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold text-white">Aperitivo</h4>
                    <p className="text-white text-opacity-80">Presso la Tenuta "VIGNANOVA"</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Galleria fotografica dell'evento */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Galleria fotografica</h2>

          {/* Sezione 1: Relatori e presentazioni */}
          <h3 className="text-xl font-semibold text-white mb-4">Relatori e presentazioni</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20241228-WA0005.jpg-pzZ3DQfa0hRJJQn2NxtzB22xgOCcYK.jpeg"
                alt="Presentazione del Premio Aniello De Vita"
                className="w-full h-auto"
              />
              <div className="bg-black bg-opacity-20 backdrop-blur-sm p-3 text-white text-sm">
                Presentazione dell'evento con i relatori
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20241228-WA0021.jpg-qHAt71QbmzrAi06BzkDXEElvi7ji2c.jpeg"
                alt="Relatore durante la presentazione"
                className="w-full h-auto"
              />
              <div className="bg-black bg-opacity-20 backdrop-blur-sm p-3 text-white text-sm">
                Intervento di un relatore durante l'evento
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20241228-WA0013.jpg-cvsYZO4aEjdsDOHT52RXiQ4NpVTGfJ.jpeg"
                alt="Relatore durante l'intervento"
                className="w-full h-auto"
              />
              <div className="bg-black bg-opacity-20 backdrop-blur-sm p-3 text-white text-sm">
                Intervento sulla musica cilentana
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20241228-WA0017.jpg-G7YQv5s9r4HMBVKGwi2mlfdPC9hyZi.jpeg"
                alt="Relatore in piedi durante la presentazione"
                className="w-full h-auto"
              />
              <div className="bg-black bg-opacity-20 backdrop-blur-sm p-3 text-white text-sm">
                Discussione sul valore della musica d'autore
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20241228-WA0012.jpg-f89QdllmUGg6lhsMzMzJb8sgJBnhfx.jpeg"
                alt="Relatori in discussione"
                className="w-full h-auto"
              />
              <div className="bg-black bg-opacity-20 backdrop-blur-sm p-3 text-white text-sm">
                Discussione sul diritto d'autore nell'era digitale
              </div>
            </div>
          </div>

          {/* Sezione 2: Partecipanti e pubblico */}
          <h3 className="text-xl font-semibold text-white mb-4">Partecipanti e pubblico</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20241228-WA0010.jpg-4FrDzKESkw8hYn3CnxYW5D85IKKcwu.jpeg"
                alt="Pubblico all'evento"
                className="w-full h-auto"
              />
              <div className="bg-black bg-opacity-20 backdrop-blur-sm p-3 text-white text-sm">
                Il pubblico attento durante gli interventi
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20241228-WA0018.jpg-RsHUOfBItQShaMVoMavDkqa0E5NbtA.jpeg"
                alt="Giovani partecipanti all'evento"
                className="w-full h-auto"
              />
              <div className="bg-black bg-opacity-20 backdrop-blur-sm p-3 text-white text-sm">
                Giovani partecipanti interessati alla musica cilentana
              </div>
            </div>
          </div>

          {/* Sezione 3: Momenti dell'evento */}
          <h3 className="text-xl font-semibold text-white mb-4">Momenti dell'evento</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20241228-WA0022.jpg-xl0s4mNE17WPRXc0PY6058JVBvjC81.jpeg"
                alt="Consegna dei materiali informativi"
                className="w-full h-auto"
              />
              <div className="bg-black bg-opacity-20 backdrop-blur-sm p-3 text-white text-sm">
                Consegna dei materiali informativi sul Premio
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20241228-WA0020.jpg-Ea5BYoIY2Ktt1LtpvTSPykdUTO45bI.jpeg"
                alt="Giovane partecipante con materiale informativo"
                className="w-full h-auto"
              />
              <div className="bg-black bg-opacity-20 backdrop-blur-sm p-3 text-white text-sm">
                Giovane partecipante con la brochure dell'evento
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20241228-WA0024.jpg-npNiqe3lcdXqcrOealO3BQKJ8Ep8Tf.jpeg"
                alt="Partecipante con materiale informativo"
                className="w-full h-auto"
              />
              <div className="bg-black bg-opacity-20 backdrop-blur-sm p-3 text-white text-sm">
                Partecipante con la brochure del Premio Aniello De Vita
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20241228-WA0023.jpg-PtLyDTNDIsV75r3jheKXXOaxCqFJuu.jpeg"
                alt="Scambio di materiali informativi"
                className="w-full h-auto"
              />
              <div className="bg-black bg-opacity-20 backdrop-blur-sm p-3 text-white text-sm">
                Scambio di informazioni sul Premio Aniello De Vita
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20241228-WA0025.jpg-5OS9PAeeSQOc0eKXvze0jjY9z7ztCo.jpeg"
                alt="Foto dell'evento Premio Aniello De Vita"
                className="w-full h-auto"
              />
              <div className="bg-black bg-opacity-20 backdrop-blur-sm p-3 text-white text-sm">
                Preparativi per il Premio Aniello De Vita 2024
              </div>
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Partecipa all'evento</h2>
          <p className="text-white text-opacity-90 mb-6">
            Non perdere questa occasione unica di approfondire la conoscenza della musica cilentana e del Premio Aniello
            De Vita. L'evento è aperto al pubblico e gratuito.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contatti"
              className="bg-white text-festival-orange font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all"
            >
              Contattaci per informazioni
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

