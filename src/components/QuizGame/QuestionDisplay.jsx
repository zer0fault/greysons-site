export default function QuestionDisplay({ question }) {
  return (
    <div className="text-center my-6">
      <p className="text-4xl md:text-5xl font-pixel text-baldi-yellow tracking-widest">
        {question.text}
      </p>
    </div>
  )
}
