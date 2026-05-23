function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function generateQuestion() {
  const ops = ['+', '-']
  const op = ops[Math.floor(Math.random() * ops.length)]
  let a = Math.floor(Math.random() * 10) + 1
  let b = Math.floor(Math.random() * 10) + 1
  if (op === '-' && b > a) [a, b] = [b, a]
  const answer = op === '+' ? a + b : a - b
  return { a, b, op, answer, text: `${a} ${op} ${b} = ?` }
}

export function generateAnswers(correctAnswer) {
  const pool = new Set()
  for (let offset = 1; offset <= 6; offset++) {
    pool.add(correctAnswer + offset)
    if (correctAnswer - offset >= 0) pool.add(correctAnswer - offset)
  }
  const distractors = shuffle([...pool]).slice(0, 3)
  return shuffle([correctAnswer, ...distractors])
}
