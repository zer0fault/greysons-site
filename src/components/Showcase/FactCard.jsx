export default function FactCard({ icon, text }) {
  return (
    <div className="flex items-center gap-6 bg-baldi-black border-4 border-baldi-yellow rounded-2xl p-6">
      <span className="text-5xl">{icon}</span>
      <p className="font-pixel text-sm text-white leading-relaxed">{text}</p>
    </div>
  )
}
