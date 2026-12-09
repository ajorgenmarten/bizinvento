import { FormEvent, JSX, PropsWithChildren, useState } from 'react'
import { LockKeyhole } from 'lucide-react'
import { Button } from '@renderer/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@renderer/components/ui/card'
import { Input } from '@renderer/components/ui/input'
import { Label } from '@renderer/components/ui/label'
import { useSettings } from '@renderer/contexts/settings/provider'
import AppHeader from './app-header'
import { toast } from 'react-toastify'

export default function PinGate(props: PropsWithChildren): JSX.Element {
  const { isLocked, pinUnlocked, verifyPin, settingsReady } = useSettings()
  const [pin, setPin] = useState('')
  const [loading, setLoading] = useState(false)

  if (settingsReady && (!isLocked || pinUnlocked)) return <>{props.children}</>

  const onSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()
    if (loading || pin.length !== 6) return
    setLoading(true)
    try {
      const ok = await verifyPin(pin)
      if (!ok) {
        toast.error('PIN incorrecto')
        setPin('')
      }
    } catch (error) {
      toast.error((error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md items-center px-6 py-16">
        <Card className="w-full bg-card/80">
          <CardHeader>
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                <LockKeyhole className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <CardTitle>{settingsReady ? 'Módulo protegido' : 'Cargando…'}</CardTitle>
                <CardDescription>
                  {settingsReady
                    ? 'Introduce el PIN de 6 dígitos para acceder a este módulo.'
                    : 'Comprobando la configuración de seguridad.'}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          {settingsReady && (
            <CardContent>
              <form className="flex flex-col gap-4" onSubmit={onSubmit}>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="module-pin">PIN</Label>
                  <Input
                    id="module-pin"
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    pattern="[0-9]{6}"
                    placeholder="••••••"
                    className="tracking-[0.3em]"
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    autoFocus
                    required
                  />
                </div>
                <Button type="submit" disabled={loading || pin.length !== 6} className="w-full">
                  Desbloquear
                </Button>
              </form>
            </CardContent>
          )}
        </Card>
      </main>
    </div>
  )
}
