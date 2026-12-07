import { type FormEvent, JSX, useEffect, useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, History, Loader2, Minus, Plus, Wallet } from 'lucide-react'
import { Badge } from '@renderer/components/ui/badge'
import { Button } from '@renderer/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@renderer/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@renderer/components/ui/dialog'
import { Input } from '@renderer/components/ui/input'
import { Label } from '@renderer/components/ui/label'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@renderer/components/ui/table'
import Pagination from '@renderer/components/ux/pagination'
import InfoCard from '@renderer/pages/warehouse/components/info-card'
import { cn } from '@renderer/lib/utils'
import { formatMoney, formatMoneyExact, formatNumber } from '@renderer/lib/format'
import { toast } from 'react-toastify'

type BudgetMovementType = 'in' | 'out'

type BudgetMovement = {
  id: string
  amount: number
  type: BudgetMovementType
  description: string | null
  createdAt: string
}

type BudgetResponse = {
  results: BudgetMovement[]
  totalItems: number
}

type BudgetStats = {
  balance: number
  totalIn: number
  totalOut: number
  totalMovements: number
}

const PAGE_SIZE = 20
const emptyStats: BudgetStats = {
  balance: 0,
  totalIn: 0,
  totalOut: 0,
  totalMovements: 0
}

const dateFormat = new Intl.DateTimeFormat('es-ES', {
  dateStyle: 'medium',
  timeStyle: 'short'
})

function formatDate(value: string): string {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : dateFormat.format(date)
}

export default function BudgetPanel(): JSX.Element {
  const [stats, setStats] = useState<BudgetStats>(emptyStats)
  const [movements, setMovements] = useState<BudgetResponse>({ results: [], totalItems: 0 })
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)
  const [dialogType, setDialogType] = useState<BudgetMovementType | null>(null)
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let cancelled = false

    Promise.all([
      window.electron.ipcRenderer.invoke('budget:stats'),
      window.electron.ipcRenderer.invoke('budget:movements', { page: page - 1 })
    ])
      .then(([statsData, movementsData]) => {
        if (cancelled) return
        setStats(statsData as BudgetStats)
        setMovements(movementsData as BudgetResponse)
      })
      .catch((error: Error) => {
        if (!cancelled) toast.error(error.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [page, reloadKey])

  const totalPages = Math.max(1, Math.ceil(movements.totalItems / PAGE_SIZE))

  const openDialog = (type: BudgetMovementType): void => {
    setDialogType(type)
    setAmount('')
    setDescription('')
  }

  const closeDialog = (): void => {
    if (!saving) setDialogType(null)
  }

  const submitBudget = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault()
    if (!dialogType || saving) return

    const parsedAmount = Number(amount.replace(',', '.'))
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      toast.error('Ingresa un importe mayor que 0')
      return
    }

    setSaving(true)
    try {
      await window.electron.ipcRenderer.invoke('budget:add', {
        type: dialogType,
        amount: parsedAmount,
        description: description.trim() || undefined
      })
      toast.success(
        dialogType === 'in' ? 'Presupuesto agregado a la caja' : 'Presupuesto retirado de la caja'
      )
      setDialogType(null)
      setAmount('')
      setDescription('')
      setLoading(true)
      setPage(1)
      setReloadKey((current) => current + 1)
    } catch (error) {
      toast.error((error as Error).message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section
      id="sales-panel-budget"
      role="tabpanel"
      aria-labelledby="sales-tab-budget"
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold tracking-tight">Presupuesto de la caja</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Consulta el historial y registra entradas o salidas de efectivo.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button variant="outline" onClick={() => openDialog('out')}>
            <Minus data-icon="inline-start" aria-hidden="true" />
            Retirar
          </Button>
          <Button onClick={() => openDialog('in')}>
            <Plus data-icon="inline-start" aria-hidden="true" />
            Agregar presupuesto
          </Button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <InfoCard info="Saldo actual" value={formatMoney(stats.balance)} icon={Wallet} />
        <InfoCard info="Total entradas" value={formatMoney(stats.totalIn)} icon={ArrowDownLeft} />
        <InfoCard info="Total salidas" value={formatMoney(stats.totalOut)} icon={ArrowUpRight} />
        <InfoCard info="Movimientos" value={formatNumber(stats.totalMovements)} icon={History} />
      </div>

      <Card className="gap-0 overflow-hidden bg-card/80">
        <CardHeader>
          <CardTitle>Historial de la caja</CardTitle>
          <CardDescription>
            {formatNumber(movements.totalItems)}{' '}
            {movements.totalItems === 1 ? 'movimiento registrado' : 'movimientos registrados'}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div
            className={cn('border-t border-border/60 transition-opacity', loading && 'opacity-60')}
          >
            {movements.results.length === 0 ? (
              <div className="flex flex-col items-center gap-3 px-5 py-16 text-center">
                <span className="grid size-11 place-items-center rounded-full bg-muted text-muted-foreground">
                  <Wallet className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium">Sin movimientos</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {loading
                      ? 'Cargando el historial de la caja…'
                      : 'Agrega presupuesto o registra una venta en efectivo para verla aquí.'}
                  </p>
                </div>
              </div>
            ) : (
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow className="border-0 hover:bg-transparent">
                    <TableHead className="h-9 px-5 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                      Movimiento
                    </TableHead>
                    <TableHead className="h-9 px-5 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                      Descripción
                    </TableHead>
                    <TableHead className="h-9 px-5 text-right text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                      Importe
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {movements.results.map((movement) => (
                    <TableRow key={movement.id} className="border-border/50 hover:bg-muted/30">
                      <TableCell className="px-5 py-3">
                        <div className="flex flex-col gap-1">
                          <Badge
                            variant={movement.type === 'in' ? 'secondary' : 'destructive'}
                            className="w-fit"
                          >
                            {movement.type === 'in' ? (
                              <ArrowDownLeft data-icon="inline-start" aria-hidden="true" />
                            ) : (
                              <ArrowUpRight data-icon="inline-start" aria-hidden="true" />
                            )}
                            {movement.type === 'in' ? 'Entrada' : 'Salida'}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {formatDate(movement.createdAt)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-[280px] truncate px-5 py-3">
                        {movement.description || 'Sin descripción'}
                      </TableCell>
                      <TableCell className="px-5 py-3 text-right">
                        <span
                          className={cn(
                            'text-sm font-semibold tabular-nums',
                            movement.type === 'in' ? 'text-brand' : 'text-destructive'
                          )}
                        >
                          {movement.type === 'in' ? '+' : '−'}
                          {formatMoneyExact(movement.amount)}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>

          {movements.totalItems > 0 && (
            <div className="border-t border-border/60 px-5 py-3">
              <Pagination
                page={page}
                paginationSize={5}
                totalItems={movements.totalItems}
                totalPages={totalPages}
                itemsLabel="movimientos"
                onPageChange={(next) => {
                  setLoading(true)
                  setPage(next)
                }}
              />
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog
        open={dialogType !== null}
        onOpenChange={(open) => {
          if (!open) closeDialog()
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {dialogType === 'in'
                ? 'Agregar presupuesto a la caja'
                : 'Retirar presupuesto de la caja'}
            </DialogTitle>
            <DialogDescription>
              {dialogType === 'in'
                ? 'Registra una entrada de efectivo en la caja.'
                : `Registra una salida de efectivo. Saldo disponible: ${formatMoneyExact(stats.balance)}.`}
            </DialogDescription>
          </DialogHeader>
          <form className="flex flex-col gap-4" onSubmit={submitBudget}>
            <div className="flex flex-col gap-2">
              <Label htmlFor="budget-amount">Importe</Label>
              <Input
                id="budget-amount"
                type="number"
                inputMode="decimal"
                min="0.01"
                step="0.01"
                required
                autoFocus
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder="0.00"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="budget-description">Descripción (opcional)</Label>
              <Input
                id="budget-description"
                maxLength={120}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder={dialogType === 'in' ? 'Aporte a la caja' : 'Compra de suministros'}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeDialog} disabled={saving}>
                Cancelar
              </Button>
              <Button
                type="submit"
                variant={dialogType === 'out' ? 'destructive' : 'default'}
                disabled={saving}
              >
                {saving ? (
                  <Loader2 className="animate-spin" aria-hidden="true" />
                ) : dialogType === 'out' ? (
                  <Minus aria-hidden="true" />
                ) : (
                  <Plus aria-hidden="true" />
                )}
                {dialogType === 'in' ? 'Agregar' : 'Retirar'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
