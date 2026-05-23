export default function LivesDisplay({ lives }) {
  return (
    <div className="flex gap-2 justify-center" aria-label={`${lives} lives remaining`}>
      {Array.from({ length: 3 }, (_, i) => (
        <span key={i} className={`text-3xl ${i < lives ? 'opacity-100' : 'opacity-20'}`}>
          ❤️
        </span>
      ))}
    </div>
  )
}
