import Link from 'next/link';

export default function SimpleFooter() {
  return (
    <footer className="bg-black bg-opacity-30 backdrop-blur-sm border-t border-white border-opacity-10 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Premio Aniello De Vita</h3>
            <p className="text-white text-opacity-70 mb-4">
              Ideato da Lillo De Marco e prodotto da Cilento Music Festival. Un riconoscimento dedicato alla memoria del
              maestro della musica tradizionale cilentana.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Link Rapidi</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-white text-opacity-70 hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/aniello-de-vita" className="text-white text-opacity-70 hover:text-white hover:underline">
                  Aniello De Vita
                </Link>
              </li>
              <li>
                <Link href="/edizioni" className="text-white text-opacity-70 hover:text-white hover:underline">
                  Edizioni
                </Link>
              </li>
              <li>
                <Link href="/vincitori" className="text-white text-opacity-70 hover:text-white hover:underline">
                  Vincitori
                </Link>
              </li>
            </ul>
          </div>

          {/* Contatti */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contatti</h3>
            <ul className="space-y-2">
              <li className="text-white text-opacity-70">
                Email: premioaniellodevita@libero.it
              </li>
              <li className="text-white text-opacity-70">
                Email: statale_18@libero.it
              </li>
              <li className="text-white text-opacity-70">
                Tel: 333 8267216
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white border-opacity-10 mt-8 pt-4 text-center text-white text-opacity-60 text-sm">
          <p>© {new Date().getFullYear()} Premio Aniello De Vita. Tutti i diritti riservati.</p>
        </div>
      </div>
    </footer>
  );
}
