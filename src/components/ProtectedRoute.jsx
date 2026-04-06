import { useState } from 'react'
import Button from './Button'
import Container from './Container'

const PASSWORD = 'R3S5G2J'
const SESSION_KEY = 'portfolio_cs_unlocked'

export default function ProtectedRoute({ children }) {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(SESSION_KEY) === 'true'
  )
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  if (unlocked) return children

  function handleSubmit(e) {
    e.preventDefault()
    if (value === PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, 'true')
      setUnlocked(true)
    } else {
      setError(true)
      setValue('')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center pt-[112px]">
      <Container className="flex justify-center">
        <div className="flex flex-col items-center gap-sp-24 w-full max-w-[420px]">
          <p className="type-body-md text-text-highlight text-center">
            Enter the password to view this case study.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-sp-16 w-full">
            <input
              type="password"
              value={value}
              onChange={(e) => { setValue(e.target.value); setError(false) }}
              placeholder="Password"
              autoFocus
              className="w-full h-[44px] px-sp-16 rounded-rd-8 border border-border-primary bg-surface-bg-base font-body text-body-md font-semibold text-text-base placeholder:font-normal placeholder:text-text-highlight focus:outline-none focus:border-text-base transition-colors box-border"
            />
            {error && (
              <p className="type-body-sm text-red-500">Incorrect password. Try again.</p>
            )}
            <Button type="submit" variant="selected" className="self-center">
              Unlock
            </Button>
          </form>
        </div>
      </Container>
    </div>
  )
}
