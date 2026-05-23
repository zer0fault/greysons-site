import { renderHook, act } from '@testing-library/react'
import { useCalculator } from './useCalculator'

it('starts with display "0"', () => {
  const { result } = renderHook(() => useCalculator())
  expect(result.current.display).toBe('0')
})

it('builds display as digits are entered', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleDigit(3))
  expect(result.current.display).toBe('53')
})

it('replaces leading zero when typing first digit', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(7))
  expect(result.current.display).toBe('7')
})

it('evaluates simple addition', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleOperator('+'))
  act(() => result.current.handleDigit(3))
  act(() => result.current.handleEquals())
  expect(result.current.display).toBe('5 + 3 = 8')
})

it('evaluates chained operations left-to-right', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleOperator('+'))
  act(() => result.current.handleDigit(3))
  act(() => result.current.handleOperator('-'))
  act(() => result.current.handleDigit(2))
  act(() => result.current.handleEquals())
  expect(result.current.display).toBe('5 + 3 - 2 = 6')
})

it('evaluates subtraction', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(9))
  act(() => result.current.handleOperator('-'))
  act(() => result.current.handleDigit(4))
  act(() => result.current.handleEquals())
  expect(result.current.display).toBe('9 - 4 = 5')
})

it('evaluates multiplication', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(3))
  act(() => result.current.handleOperator('×'))
  act(() => result.current.handleDigit(4))
  act(() => result.current.handleEquals())
  expect(result.current.display).toBe('3 × 4 = 12')
})

it('evaluates division', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(8))
  act(() => result.current.handleOperator('÷'))
  act(() => result.current.handleDigit(4))
  act(() => result.current.handleEquals())
  expect(result.current.display).toBe('8 ÷ 4 = 2')
})

it('shows ERR on division by zero', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleOperator('÷'))
  act(() => result.current.handleDigit(0))
  act(() => result.current.handleEquals())
  expect(result.current.display).toContain('ERR')
})

it('clears all state', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleOperator('+'))
  act(() => result.current.handleClear())
  expect(result.current.display).toBe('0')
})

it('starts fresh expression after equals then new digit', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleOperator('+'))
  act(() => result.current.handleDigit(3))
  act(() => result.current.handleEquals())
  act(() => result.current.handleDigit(2))
  expect(result.current.display).toBe('2')
})

it('chains result into next expression via operator after equals', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleOperator('+'))
  act(() => result.current.handleDigit(3))
  act(() => result.current.handleEquals())
  act(() => result.current.handleOperator('×'))
  act(() => result.current.handleDigit(2))
  act(() => result.current.handleEquals())
  expect(result.current.display).toBe('8 × 2 = 16')
})

it('returns baldiNod false by default', () => {
  const { result } = renderHook(() => useCalculator())
  expect(result.current.baldiNod).toBe(false)
})
