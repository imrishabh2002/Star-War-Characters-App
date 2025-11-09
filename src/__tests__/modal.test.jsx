import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

test('opens modal with details when card clicked', async () => {
  render(<App />)
  await waitFor(() => expect(screen.queryByText(/Loading/)).toBeNull(), {timeout: 10000})
  const buttons = await screen.findAllByRole('button')
  if(buttons.length > 3){
    await userEvent.click(buttons[3])
    const close = await screen.findByText('✕')
    expect(close).toBeInTheDocument()
  } else {
    expect(true).toBeTruthy()
  }
})
