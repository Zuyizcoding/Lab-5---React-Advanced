import { describe, it, vi, afterAll, beforeAll, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Bomb, ErrorBoundary } from '../src/components/ErrorBoundary'

describe('ErrorBoundary', () => {
  const originalError = console.error

  beforeAll(() => {
    console.error = vi.fn()
  })

  afterAll(() => {
    console.error = originalError
  })

  it('shows fallback UI when child throws', () => {
    render(
      <ErrorBoundary fallback={<p>Something went wrong</p>}>
        <Bomb />
      </ErrorBoundary>,
    )

    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument()
  })
})

