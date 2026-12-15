import { JSX, useState } from 'react'
import {
  BarChart3,
  ClipboardList,
  Download,
  FileBarChart,
  Loader2,
  Package,
  TrendingUp
} from 'lucide-react'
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@renderer/components/ui/table'
import InfoCard from '@renderer/pages/warehouse/components/info-card'
import { cn } from '@renderer/lib/utils'
import { formatMoney, formatNumber } from '@renderer/lib/format'
import { toast } from 'react-toastify'
import { buildCsv, dateSuffix, downloadCsv } from '../utils/report-csv'

type ReportType =
  'daily-sales' | 'product-sales' | 'period-sales' | 'inventory-valuation' | 'inventory-movements'

type DailySalesSummary = {
  grossTotal: number
  netTotal: number
  cashTotal: number
  cardTotal: number
  orders: number
}

type DailySalesRow = {
  date: string
  grossTotal: number
  netTotal: number
  cashTotal: number
  cardTotal: number
  orders: number
}

type DailySalesReport = { summary: DailySalesSummary; rows: DailySalesRow[] }

type ProductSalesRow = {
  productId: string
  productName: string
  quantity: number
  averagePrice: number
  total: number
}

type PeriodSalesRow = {
  period: string
  orders: number
  quantity: number
  total: number
}

type PeriodComparison = { label: string; total: number; orders: number }

type PeriodSalesReport = {
  byDay: PeriodSalesRow[]
  byWeek: PeriodSalesRow[]
  byMonth: PeriodSalesRow[]
  topDays: PeriodSalesRow[]
  comparison: { previous: PeriodComparison; current: PeriodComparison }
}

type InventoryValuationRow = {
  productId: string
  productName: string
  quantity: number
  unitCost: number
  total: number
}

type InventoryMovementRow = {
  id: string
  date: string
  productName: string
  orderType: string
  quantity: number
}

type ReportData =
  | DailySalesReport
  | ProductSalesRow[]
  | PeriodSalesReport
  | InventoryValuationRow[]
  | InventoryMovementRow[]

const reportOptions: { key: ReportType; label: string }[] = [
  { key: 'daily-sales', label: 'Resumen diario' },
  { key: 'product-sales', label: 'Ventas por producto' },
  { key: 'period-sales', label: 'Por periodo y horario' },
  { key: 'inventory-valuation', label: 'Valoración de inventario' },
  { key: 'inventory-movements', label: 'Movimientos' }
]

const orderTypeLabels: Record<string, string> = {
  import: 'Entrada',
  export: 'Venta',
  house: 'Consumo interno',
  trash: 'Desecho'
}

function formatDateTime(value: string): string {
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat('es-ES', { dateStyle: 'medium', timeStyle: 'short' }).format(date)
}

function toCsv(report: ReportType, data: ReportData): string {
  switch (report) {
    case 'daily-sales': {
      const value = data as DailySalesReport
      return buildCsv(
        ['Fecha', 'Total bruto', 'Total neto', 'Efectivo', 'Transferencia', 'Órdenes'],
        value.rows.map((row) => [
          row.date,
          row.grossTotal.toFixed(2),
          row.netTotal.toFixed(2),
          row.cashTotal.toFixed(2),
          row.cardTotal.toFixed(2),
          row.orders
        ])
      )
    }
    case 'product-sales': {
      const rows = data as ProductSalesRow[]
      return buildCsv(
        ['Producto', 'Cantidad vendida', 'Precio promedio', 'Importe total'],
        rows.map((row) => [
          row.productName,
          row.quantity,
          row.averagePrice.toFixed(2),
          row.total.toFixed(2)
        ])
      )
    }
    case 'period-sales': {
      const value = data as PeriodSalesReport
      const rows: (string | number)[][] = []
      const append = (title: string, items: PeriodSalesRow[]): void => {
        rows.push([title])
        rows.push(['Periodo', 'Órdenes', 'Unidades', 'Importe total'])
        items.forEach((item) =>
          rows.push([item.period, item.orders, item.quantity, item.total.toFixed(2)])
        )
        rows.push([])
      }
      append('Ventas por día', value.byDay)
      append('Ventas por semana', value.byWeek)
      append('Ventas por mes', value.byMonth)
      append('Días de mayor actividad', value.topDays)
      rows.push(['Comparación entre períodos'])
      rows.push(['Período', 'Órdenes', 'Importe total'])
      rows.push([
        `Anterior (${value.comparison.previous.label})`,
        value.comparison.previous.orders,
        value.comparison.previous.total.toFixed(2)
      ])
      rows.push([
        `Actual (${value.comparison.current.label})`,
        value.comparison.current.orders,
        value.comparison.current.total.toFixed(2)
      ])
      return buildCsv(
        ['Informe'],
        rows.map((row) => [row[0] ?? '', ...row.slice(1)])
      )
    }
    case 'inventory-valuation': {
      const rows = data as InventoryValuationRow[]
      return buildCsv(
        ['Producto', 'Cantidad disponible', 'Coste unitario', 'Valor total'],
        rows.map((row) => [
          row.productName,
          row.quantity,
          row.unitCost.toFixed(2),
          row.total.toFixed(2)
        ])
      )
    }
    case 'inventory-movements': {
      const rows = data as InventoryMovementRow[]
      return buildCsv(
        ['Fecha y hora', 'Producto', 'Tipo', 'Cantidad'],
        rows.map((row) => [
          row.date,
          row.productName,
          orderTypeLabels[row.orderType] ?? row.orderType,
          row.quantity
        ])
      )
    }
  }
}

function filenameFor(report: ReportType): string {
  const names: Record<ReportType, string> = {
    'daily-sales': 'resumen-diario-ventas',
    'product-sales': 'ventas-por-producto',
    'period-sales': 'ventas-por-periodo',
    'inventory-valuation': 'valorizacion-inventario',
    'inventory-movements': 'movimientos-inventario'
  }
  return `${names[report]}-${dateSuffix()}.csv`
}

export default function ReportsPanel(): JSX.Element {
  const [report, setReport] = useState<ReportType>('daily-sales')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [data, setData] = useState<ReportData | null>(null)
  const [loading, setLoading] = useState(false)
  const [downloading, setDownloading] = useState(false)

  const generate = async (): Promise<void> => {
    if (from && to && from > to) {
      toast.error('La fecha de inicio debe ser menor o igual que la fecha final')
      return
    }
    setLoading(true)
    try {
      const result = await window.electron.ipcRenderer.invoke('reports:get', {
        report,
        from: from || undefined,
        to: to || undefined
      })
      setData(result as ReportData)
    } catch (error) {
      toast.error((error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  const download = (): void => {
    if (!data) return
    setDownloading(true)
    try {
      downloadCsv(toCsv(report, data), filenameFor(report))
      toast.success('Informe descargado')
    } catch (error) {
      toast.error((error as Error).message)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <section id="sales-panel-reports" role="tabpanel" aria-labelledby="sales-tab-reports">
      <Card className="border-border/60 bg-card/80">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileBarChart className="size-5 text-brand" aria-hidden="true" />
            Informes
          </CardTitle>
          <CardDescription>
            Genera y descarga informes de ventas e inventario en formato CSV.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {reportOptions.map((option) => (
              <Button
                key={option.key}
                type="button"
                variant={report === option.key ? 'default' : 'outline'}
                className={cn('justify-start', report === option.key && 'bg-brand')}
                onClick={() => {
                  setReport(option.key)
                  setData(null)
                }}
              >
                {option.key === 'daily-sales' && <BarChart3 data-icon="inline-start" />}
                {option.key === 'product-sales' && <Package data-icon="inline-start" />}
                {option.key === 'period-sales' && <TrendingUp data-icon="inline-start" />}
                {option.key === 'inventory-valuation' && <ClipboardList data-icon="inline-start" />}
                {option.key === 'inventory-movements' && <FileBarChart data-icon="inline-start" />}
                {option.label}
              </Button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto_auto] sm:items-end">
            <div className="space-y-1.5">
              <Label htmlFor="report-from">Desde</Label>
              <Input
                id="report-from"
                type="date"
                value={from}
                onChange={(e) => {
                  setFrom(e.target.value)
                  setData(null)
                }}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="report-to">Hasta</Label>
              <Input
                id="report-to"
                type="date"
                value={to}
                onChange={(e) => {
                  setTo(e.target.value)
                  setData(null)
                }}
              />
            </div>
            <Button type="button" onClick={generate} disabled={loading}>
              {loading && <Loader2 className="animate-spin" data-icon="inline-start" />}
              Generar
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={download}
              disabled={!data || downloading}
            >
              {downloading ? (
                <Loader2 className="animate-spin" data-icon="inline-start" />
              ) : (
                <Download data-icon="inline-start" />
              )}
              Descargar CSV
            </Button>
          </div>

          {loading && (
            <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" /> Generando informe...
            </div>
          )}

          {!loading && !data && (
            <div className="flex flex-col items-center gap-2 py-10 text-center text-muted-foreground">
              <FileBarChart className="size-8" aria-hidden="true" />
              <p className="text-sm">Selecciona un informe, ajusta las fechas y pulsa Generar.</p>
            </div>
          )}

          {!loading && data && renderPreview(report, data)}
        </CardContent>
      </Card>
    </section>
  )
}

function renderPreview(report: ReportType, data: ReportData): JSX.Element {
  if (report === 'daily-sales') {
    const value = data as DailySalesReport
    return (
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <InfoCard
            info="Total bruto"
            value={formatMoney(value.summary.grossTotal)}
            icon={BarChart3}
          />
          <InfoCard
            info="Total neto"
            value={formatMoney(value.summary.netTotal)}
            icon={TrendingUp}
          />
          <InfoCard
            info="Efectivo"
            value={formatMoney(value.summary.cashTotal)}
            icon={ClipboardList}
          />
          <InfoCard info="Órdenes" value={formatNumber(value.summary.orders)} icon={FileBarChart} />
        </div>
        <p className="text-xs text-muted-foreground">
          Transferencia: {formatMoney(value.summary.cardTotal)}. El total neto estima el coste
          usando el último coste de importación registrado por producto.
        </p>
        <PreviewTable
          headers={['Fecha', 'Bruto', 'Neto', 'Efectivo', 'Transferencia', 'Órdenes']}
          rows={value.rows.map((row) => [
            row.date,
            formatMoney(row.grossTotal),
            formatMoney(row.netTotal),
            formatMoney(row.cashTotal),
            formatMoney(row.cardTotal),
            formatNumber(row.orders)
          ])}
        />
      </div>
    )
  }

  if (report === 'product-sales') {
    const rows = data as ProductSalesRow[]
    return (
      <PreviewTable
        headers={['Producto', 'Cantidad', 'Precio promedio', 'Importe total']}
        rows={rows.map((row) => [
          row.productName,
          formatNumber(row.quantity),
          formatMoney(row.averagePrice),
          formatMoney(row.total)
        ])}
      />
    )
  }

  if (report === 'period-sales') {
    const value = data as PeriodSalesReport
    return (
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Comparación entre períodos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Anterior</span>
                <span>{formatMoney(value.comparison.previous.total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Actual</span>
                <span>{formatMoney(value.comparison.current.total)}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Días de mayor actividad</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              {value.topDays.length === 0 && <p className="text-muted-foreground">Sin datos</p>}
              {value.topDays.map((row) => (
                <div key={row.period} className="flex justify-between">
                  <span className="text-muted-foreground">{row.period}</span>
                  <span>{formatMoney(row.total)}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        <PreviewTable
          headers={['Día', 'Órdenes', 'Unidades', 'Importe total']}
          rows={value.byDay.map((row) => [
            row.period,
            formatNumber(row.orders),
            formatNumber(row.quantity),
            formatMoney(row.total)
          ])}
        />
        <PreviewTable
          headers={['Semana', 'Órdenes', 'Unidades', 'Importe total']}
          rows={value.byWeek.map((row) => [
            row.period,
            formatNumber(row.orders),
            formatNumber(row.quantity),
            formatMoney(row.total)
          ])}
        />
        <PreviewTable
          headers={['Mes', 'Órdenes', 'Unidades', 'Importe total']}
          rows={value.byMonth.map((row) => [
            row.period,
            formatNumber(row.orders),
            formatNumber(row.quantity),
            formatMoney(row.total)
          ])}
        />
      </div>
    )
  }

  if (report === 'inventory-valuation') {
    const rows = data as InventoryValuationRow[]
    return (
      <PreviewTable
        headers={['Producto', 'Cantidad disponible', 'Coste unitario', 'Valor total']}
        rows={rows.map((row) => [
          row.productName,
          formatNumber(row.quantity),
          formatMoney(row.unitCost),
          formatMoney(row.total)
        ])}
      />
    )
  }

  const rows = data as InventoryMovementRow[]
  return (
    <PreviewTable
      headers={['Fecha y hora', 'Producto', 'Tipo', 'Cantidad']}
      rows={rows.map((row) => [
        formatDateTime(row.date),
        row.productName,
        orderTypeLabels[row.orderType] ?? row.orderType,
        formatNumber(row.quantity)
      ])}
    />
  )
}

function PreviewTable({ headers, rows }: { headers: string[]; rows: string[][] }): JSX.Element {
  if (!rows.length) {
    return (
      <p className="py-6 text-center text-sm text-muted-foreground">Sin datos para el informe.</p>
    )
  }
  return (
    <div className="max-h-80 overflow-auto rounded-md border border-border/60">
      <Table>
        <TableHeader>
          <TableRow>
            {headers.map((header) => (
              <TableHead key={header}>{header}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={index}>
              {row.map((cell, cellIndex) => (
                <TableCell key={cellIndex} className="tabular-nums">
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
