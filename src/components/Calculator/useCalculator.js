import { useState } from 'react'

function evalOp(a, op, b) {
  switch (op) {
    case '+': return a + b
    case '-': return a - b
    case '×': return a * b
    case '÷': return b !== 0 ? parseFloat((a / b).toFixed(4)) : 'ERR'
    default:  return b
  }
}

export function useCalculator() {
  const [currentInput,    setCurrentInput]    = useState('0')
  const [expression,      setExpression]      = useState('')
  const [firstOperand,    setFirstOperand]    = useState(null)
  const [operator,        setOperator]        = useState(null)
  const [justCalculated,  setJustCalculated]  = useState(false)
  const [baldiNod,        setBaldiNod]        = useState(false)

  function handleDigit(digit) {
    if (justCalculated) {
      setCurrentInput(String(digit))
      setExpression('')
      setFirstOperand(null)
      setOperator(null)
      setJustCalculated(false)
    } else {
      setCurrentInput(prev => prev === '0' ? String(digit) : prev + digit)
    }
  }

  function handleOperator(op) {
    const num = parseFloat(currentInput) || 0
    const newFirst =
      firstOperand !== null && operator !== null
        ? evalOp(firstOperand, operator, num)
        : num
    const baseExpr = justCalculated ? '' : expression
    setFirstOperand(newFirst)
    setOperator(op)
    setExpression(baseExpr + currentInput + ' ' + op + ' ')
    setCurrentInput('0')
    setJustCalculated(false)
  }

  function handleEquals() {
    if (operator === null) return
    const num = parseFloat(currentInput) || 0
    const res = evalOp(firstOperand, operator, num)
    const resStr =
      typeof res === 'number'
        ? Number.isInteger(res) ? String(res) : res.toFixed(2)
        : res
    setExpression(expression + currentInput + ' = ')
    setCurrentInput(resStr)
    setFirstOperand(null)
    setOperator(null)
    setJustCalculated(true)
    setBaldiNod(true)
    setTimeout(() => setBaldiNod(false), 600)
  }

  function handleClear() {
    setCurrentInput('0')
    setExpression('')
    setFirstOperand(null)
    setOperator(null)
    setJustCalculated(false)
    setBaldiNod(false)
  }

  return {
    display: expression + currentInput,
    baldiNod,
    handleDigit,
    handleOperator,
    handleEquals,
    handleClear,
  }
}
