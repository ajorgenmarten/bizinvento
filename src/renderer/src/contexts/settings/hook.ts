import { SubmitEventHandler, useEffect, useState } from 'react'
import { toast } from 'react-toastify'

type Theme = 'dark' | 'light' | 'device'
type ChangeOptions = 'theme' | 'revenue' | 'lockPin'
export type SettingsHookReturn = {
  change: (option: ChangeOptions, value: Theme | string | number | null | undefined) => void
  theme: Theme
  saved: boolean
  revenue: number
  isLocked: boolean
  lockPin: string | null
  onSubmit: SubmitEventHandler
  pinUnlocked: boolean
  verifyPin: (pin: string) => Promise<boolean>
  lockSession: () => void
  settingsReady: boolean
}

export default function useSettingsHook(): SettingsHookReturn {
  const [saved, setSaved] = useState(true)
  const [theme, setTheme] = useState<Theme>('dark')
  const [revenue, setRevenue] = useState(0)
  const [isLocked, setIsLocked] = useState(false)
  // undefined = unchanged, null = remove pin, string = set new pin
  const [lockPin, setLockPin] = useState<string | null | undefined>(undefined)
  const [pinUnlocked, setPinUnlocked] = useState(false)
  const [settingsReady, setSettingsReady] = useState(false)

  useEffect(() => {
    window.electron.ipcRenderer
      .invoke('settings:get-settings')
      .then((response) => {
        setTheme(response.theme as Theme)
        setRevenue(response.revenue)
        setIsLocked(response.isLocked)
        if (!response.isLocked) setPinUnlocked(true)
      })
      .finally(() => setSettingsReady(true))
  }, [])

  useEffect(() => {
    const mediaQuery = matchMedia('(prefers-color-scheme: dark)')
    const html = document.querySelector('html') as HTMLElement

    const applyTheme = (): void => {
      const isDark = theme === 'dark' || (theme === 'device' && mediaQuery.matches)
      html.classList.toggle('dark', isDark)
    }

    applyTheme()
    mediaQuery.addEventListener('change', applyTheme)
    return () => mediaQuery.removeEventListener('change', applyTheme)
  }, [theme])

  function change(option: ChangeOptions, value: Theme | string | number | null | undefined): void {
    setSaved(false)
    if (option == 'theme') setTheme(value as Theme)
    if (option == 'revenue') setRevenue(value as number)
    if (option == 'lockPin') {
      if (value === undefined) setLockPin(undefined)
      else if (value === null) setLockPin(null)
      else setLockPin(String(value))
    }
  }

  const onSubmit: SubmitEventHandler = (e) => {
    e.preventDefault()
    const dataToSave: { lockPin?: string | null; revenue: number; theme: string } = {
      revenue: Number(revenue),
      theme: String(theme)
    }

    // Only send lockPin when the user explicitly changed it.
    if (lockPin !== undefined) {
      // Enabling the lock without a valid pin would leave the app unlocked.
      if (lockPin !== null && !/^\d{6}$/.test(lockPin)) {
        toast.error('El PIN debe tener exactamente 6 dígitos.')
        return
      }
      dataToSave.lockPin = lockPin
    }

    window.electron.ipcRenderer
      .invoke('settings:set-settings', dataToSave)
      .then(() => {
        setSaved(true)
        const nextLocked = lockPin === null ? false : typeof lockPin === 'string' ? true : isLocked
        setIsLocked(nextLocked)
        if (!nextLocked) setPinUnlocked(true)
        if (typeof lockPin === 'string') setPinUnlocked(true)
        setLockPin(undefined)
      })
      .catch((error) => {
        toast.error((error as Error).message)
      })
  }

  const verifyPin = async (pin: string): Promise<boolean> => {
    const ok = (await window.electron.ipcRenderer.invoke('settings:check-pin', { pin })) as boolean
    if (ok) setPinUnlocked(true)
    return ok
  }

  const lockSession = (): void => {
    if (isLocked) setPinUnlocked(false)
  }

  return {
    change,
    theme,
    saved,
    revenue,
    isLocked,
    lockPin: typeof lockPin === 'string' ? lockPin : null,
    onSubmit,
    pinUnlocked,
    verifyPin,
    lockSession,
    settingsReady
  }
}
