import CharacterCard from './CharacterCard'
import FactCard from './FactCard'
import YoutubeEmbed from './YoutubeEmbed'
import { CHARACTERS, FACTS, SONG_URL } from './showcaseData'

export default function Showcase() {
  return (
    <div className="max-w-4xl mx-auto p-8 flex flex-col gap-16">
      <section>
        <h2 className="font-pixel text-xl text-baldi-yellow text-center mb-8">CHARACTERS</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {CHARACTERS.map(c => (
            <CharacterCard key={c.id} name={c.name} desc={c.desc} sprite={c.sprite} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-pixel text-xl text-baldi-yellow text-center mb-8">FUN FACTS</h2>
        <div className="flex flex-col gap-4">
          {FACTS.map(f => (
            <FactCard key={f.id} icon={f.icon} text={f.text} />
          ))}
        </div>
      </section>

      <section>
        <YoutubeEmbed src={SONG_URL} />
      </section>
    </div>
  )
}
