export default function CharacterCard({ name, desc, sprite }) {
  return (
    <div className="flex flex-col items-center bg-baldi-black border-4 border-baldi-yellow rounded-2xl p-6 gap-3">
      <img src={sprite} alt={name} className="h-32 object-contain" />
      <h3 className="font-pixel text-sm text-baldi-yellow text-center">{name}</h3>
      <p className="font-pixel text-xs text-white text-center leading-relaxed">{desc}</p>
    </div>
  )
}
