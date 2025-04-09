import Link from 'next/link';
import Image from 'next/image';

export default function SimpleHeader() {
  return (
    <header className="bg-black bg-opacity-20 backdrop-blur-sm border-b border-white border-opacity-10 py-4">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative h-10 w-28">
              <Image
                src="/images/logo.png"
                alt="Premio Aniello De Vita Logo"
                width={112}
                height={40}
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-white font-medium hover:underline">
              Home
            </Link>
            <Link href="/aniello-de-vita" className="text-white font-medium hover:underline">
              Aniello De Vita
            </Link>
            <Link href="/edizioni" className="text-white font-medium hover:underline">
              Edizioni
            </Link>
            <Link href="/vincitori" className="text-white font-medium hover:underline">
              Vincitori
            </Link>
            <Link href="/contatti" className="text-white font-medium hover:underline">
              Contatti
            </Link>
          </nav>

          {/* Iscrizione Button */}
          <Link
            href="/download/modulo-iscrizione"
            className="bg-white text-festival-orange font-bold py-2 px-4 rounded-full hover:bg-opacity-90 transition-all"
          >
            Iscrizione
          </Link>
        </div>
      </div>
    </header>
  );
}
