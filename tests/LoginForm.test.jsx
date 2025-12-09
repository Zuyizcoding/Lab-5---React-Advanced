import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LoginForm from '../src/components/LoginForm'
import * as loginApi from '../src/api/login'

vi.mock('../src/api/login')

describe('LoginForm', () => {
  it('submits credentials and shows success message', async () => {
    loginApi.login.mockResolvedValueOnce({ message: 'welcome back' })
    render(<LoginForm />)

    await userEvent.type(screen.getByPlaceholderText(/user@example.com/i), 'ada@dev.io')
    await userEvent.type(screen.getByPlaceholderText(/•/), 'secret123')
    await userEvent.click(screen.getByRole('button', { name: /submit/i }))

    expect(await screen.findByText(/welcome back/i)).toBeInTheDocument()
    expect(loginApi.login).toHaveBeenCalledWith({
      email: 'ada@dev.io',
      password: 'secret123',
    })
  })
})

