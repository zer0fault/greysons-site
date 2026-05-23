export default function YoutubeEmbed({ src }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <h3 className="font-pixel text-lg text-baldi-yellow text-center">PLAY BALDI'S SONG!</h3>
      <div className="w-full max-w-2xl aspect-video rounded-xl overflow-hidden border-4 border-baldi-yellow">
        <iframe
          src={src}
          title="Baldi's Song"
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  )
}
