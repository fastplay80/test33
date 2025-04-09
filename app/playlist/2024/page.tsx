import { getTracksByYear } from "@/lib/tracks"
import AudioPlayer from "@/components/audio-player"
import Image from "next/image"

export const dynamic = "force-dynamic"

export default async function Playlist2024Page() {
  const tracks = await getTracksByYear("2024")

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto mb-8">
        <Image
          src="/images/playlist-2024-banner.png"
          alt="Playlist 2024 - 8 brani"
          width={800}
          height={800}
          className="w-full h-auto rounded-lg shadow-lg"
          priority
        />
      </div>

      {tracks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">Nessun brano disponibile per il 2024.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tracks.map((track) => (
            <div key={track.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2">{track.title}</h2>
                <p className="text-gray-600 mb-4">{track.artist}</p>
                {track.description && <p className="text-sm text-gray-500 mb-4 italic">{track.description}</p>}
                <AudioPlayer src={track.file} title={track.title} artist={track.artist} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

