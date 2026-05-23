export default function CalcDisplay({ value }) {
  return (
    <div className="w-full bg-black/50 rounded-xl p-4 border-4 border-baldi-yellow min-h-[70px] flex items-center justify-end">
      <span className="font-pixel text-xl text-white break-all text-right">
        {value || '0'}
      </span>
    </div>
  )
}
