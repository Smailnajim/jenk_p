import { fireEvent, render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App counter', () => {
  it('increments the count when the button is clicked', () => {
    render(<App />)
    const button = screen.getByRole('button', { name: /count is 0/i })

    fireEvent.click(button)

    expect(button).toHaveTextContent('count is 1')
  })
})
//afa09f5b2dba484d8e278f2b07a7daaf
// user