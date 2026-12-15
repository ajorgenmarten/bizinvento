import SQLite from '@/main/commons/services/db'
import { Injectable } from 'electron-injector'
import {
  DailySalesReport,
  DailySalesRow,
  InventoryMovementRow,
  InventoryValuationRow,
  PeriodComparison,
  PeriodSalesReport,
  PeriodSalesRow,
  ProductSalesRow,
  ReportData,
  ReportType
} from '../types/reports'

export type GetReportOptions = {
  report: ReportType
  from?: string
  to?: string
}

type DbRow = Record<string, unknown>

function num(value: unknown): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

function str(value: unknown): string {
  return value == null ? '' : String(value)
}

@Injectable()
export default class ReportsRepository {
  constructor(private readonly SQLite: SQLite) {}

  getReport(options: GetReportOptions): ReportData {
    switch (options.report) {
      case 'daily-sales':
        return this.getDailySales(options)
      case 'product-sales':
        return this.getProductSales(options)
      case 'period-sales':
        return this.getPeriodSales(options)
      case 'inventory-valuation':
        return this.getInventoryValuation()
      case 'inventory-movements':
        return this.getInventoryMovements(options)
    }
  }

  private dateFilter(
    options: GetReportOptions,
    column: string
  ): { where: string; params: string[] } {
    const conditions: string[] = []
    const params: string[] = []
    if (options.from) {
      conditions.push(`date(${column}) >= date(?)`)
      params.push(options.from)
    }
    if (options.to) {
      conditions.push(`date(${column}) <= date(?)`)
      params.push(options.to)
    }
    return { where: conditions.length ? `AND ${conditions.join(' AND ')}` : '', params }
  }

  private getDailySales(options: GetReportOptions): DailySalesReport {
    const filter = this.dateFilter(options, 'o.createdAt')
    const rows = this.SQLite.prepare(
      `SELECT
         date(o.createdAt) AS day,
         COUNT(o.id) AS orders,
         COALESCE(SUM(o.totalPrice), 0) AS grossTotal,
         COALESCE(SUM(CASE WHEN o.paymentType = 'cash' THEN o.totalPrice ELSE 0 END), 0) AS cashTotal,
         COALESCE(SUM(CASE WHEN o.paymentType = 'card' THEN o.totalPrice ELSE 0 END), 0) AS cardTotal
       FROM \`Order\` o
       WHERE o.type = 'export' ${filter.where}
       GROUP BY date(o.createdAt)
       ORDER BY day ASC`
    ).all(...filter.params) as DbRow[]

    const costRows = this.SQLite.prepare(
      `SELECT date(o.createdAt) AS day, m.productId, SUM(m.quantity) AS quantity
       FROM Movement m
       INNER JOIN \`Order\` o ON o.id = m.orderId
       WHERE o.type = 'export' ${filter.where}
       GROUP BY date(o.createdAt), m.productId`
    ).all(...filter.params) as DbRow[]

    const costByDay = new Map<string, number>()
    let totalCost = 0
    for (const row of costRows) {
      const costRow = this.SQLite.prepare(
        `SELECT cost FROM ImportInformation WHERE productId = ? ORDER BY createdAt DESC LIMIT 1`
      ).get(str(row.productId)) as { cost: number } | undefined
      const cost = num(row.quantity) * num(costRow?.cost)
      const day = str(row.day)
      costByDay.set(day, (costByDay.get(day) ?? 0) + cost)
      totalCost += cost
    }

    const daily: DailySalesRow[] = rows.map((row) => {
      const grossTotal = num(row.grossTotal)
      return {
        date: str(row.day),
        grossTotal,
        netTotal: grossTotal - (costByDay.get(str(row.day)) ?? 0),
        cashTotal: num(row.cashTotal),
        cardTotal: num(row.cardTotal),
        orders: num(row.orders)
      }
    })

    const grossTotal = daily.reduce((sum, row) => sum + row.grossTotal, 0)
    const cashTotal = daily.reduce((sum, row) => sum + row.cashTotal, 0)
    const cardTotal = daily.reduce((sum, row) => sum + row.cardTotal, 0)
    const orders = daily.reduce((sum, row) => sum + row.orders, 0)
    const netTotal = grossTotal - totalCost

    return {
      summary: { grossTotal, netTotal, cashTotal, cardTotal, orders },
      rows: daily
    }
  }

  private getProductSales(options: GetReportOptions): ProductSalesRow[] {
    const filter = this.dateFilter(options, 'o.createdAt')
    const rows = this.SQLite.prepare(
      `SELECT
         m.productId AS productId,
         COALESCE(p.name, 'Producto eliminado') AS productName,
         SUM(m.quantity) AS quantity,
         SUM(m.currentPrice * m.quantity) AS total
       FROM Movement m
       INNER JOIN \`Order\` o ON o.id = m.orderId
       LEFT JOIN Product p ON p.id = m.productId
       WHERE o.type = 'export' ${filter.where}
       GROUP BY m.productId, COALESCE(p.name, 'Producto eliminado')
       ORDER BY total DESC`
    ).all(...filter.params) as DbRow[]

    return rows.map((row) => {
      const quantity = num(row.quantity)
      const total = num(row.total)
      return {
        productId: str(row.productId),
        productName: str(row.productName),
        quantity,
        averagePrice: quantity ? total / quantity : 0,
        total
      }
    })
  }

  private getPeriodSales(options: GetReportOptions): PeriodSalesReport {
    const filter = this.dateFilter(options, 'o.createdAt')

    const aggregate = (groupBy: string): PeriodSalesRow[] => {
      const rows = this.SQLite.prepare(
        `SELECT
           ${groupBy} AS period,
           COUNT(o.id) AS orders,
           COALESCE(SUM(m.quantity), 0) AS quantity,
           COALESCE(SUM(m.currentPrice * m.quantity), 0) AS total
         FROM \`Order\` o
         LEFT JOIN Movement m ON m.orderId = o.id
         WHERE o.type = 'export' ${filter.where}
         GROUP BY ${groupBy}
         ORDER BY period ASC`
      ).all(...filter.params) as DbRow[]
      return rows.map((row) => ({
        period: str(row.period),
        orders: num(row.orders),
        quantity: num(row.quantity),
        total: num(row.total)
      }))
    }

    const byDay = aggregate(`date(o.createdAt)`)
    const byWeek = aggregate(`strftime('%Y-W%W', o.createdAt)`)
    const byMonth = aggregate(`strftime('%Y-%m', o.createdAt)`)
    const topDays = [...byDay].sort((a, b) => b.total - a.total).slice(0, 7)

    const range = this.comparisonRange(options)
    const current = this.totalsForRange(range.current.from, range.current.to)
    const previous = this.totalsForRange(range.previous.from, range.previous.to)

    return { byDay, byWeek, byMonth, topDays, comparison: { previous, current } }
  }

  private comparisonRange(options: GetReportOptions): {
    previous: { from: string; to: string }
    current: { from: string; to: string }
  } {
    const to = options.to ?? new Date().toISOString().slice(0, 10)
    const from = options.from ?? to
    const toDate = new Date(`${to}T00:00:00Z`)
    const fromDate = new Date(`${from}T00:00:00Z`)
    const days = Math.max(1, Math.round((toDate.getTime() - fromDate.getTime()) / 86_400_000) + 1)
    const previousTo = new Date(fromDate.getTime() - 86_400_000)
    const previousFrom = new Date(previousTo.getTime() - (days - 1) * 86_400_000)
    const iso = (date: Date): string => date.toISOString().slice(0, 10)
    return {
      previous: { from: iso(previousFrom), to: iso(previousTo) },
      current: { from, to }
    }
  }

  private totalsForRange(from: string, to: string): PeriodComparison {
    const row = this.SQLite.prepare(
      `SELECT COUNT(o.id) AS orders, COALESCE(SUM(o.totalPrice), 0) AS total
       FROM \`Order\` o
       WHERE o.type = 'export' AND date(o.createdAt) BETWEEN date(?) AND date(?)`
    ).get(from, to) as DbRow
    return { label: `${from} a ${to}`, total: num(row.total), orders: num(row.orders) }
  }

  private getInventoryValuation(): InventoryValuationRow[] {
    const rows = this.SQLite.prepare(
      `SELECT
         p.id AS productId,
         p.name AS productName,
         p.quantity AS quantity,
         COALESCE((
           SELECT i.cost FROM ImportInformation i
           WHERE i.productId = p.id
           ORDER BY i.createdAt DESC, i.rowid DESC
           LIMIT 1
         ), 0) AS unitCost
       FROM Product p
       ORDER BY p.name ASC`
    ).all() as DbRow[]

    return rows.map((row) => {
      const quantity = num(row.quantity)
      const unitCost = num(row.unitCost)
      return {
        productId: str(row.productId),
        productName: str(row.productName),
        quantity,
        unitCost,
        total: quantity * unitCost
      }
    })
  }

  private getInventoryMovements(options: GetReportOptions): InventoryMovementRow[] {
    const filter = this.dateFilter(options, 'o.createdAt')
    const rows = this.SQLite.prepare(
      `SELECT
         m.id AS id,
         o.createdAt AS date,
         COALESCE(p.name, 'Producto eliminado') AS productName,
         o.type AS orderType,
         m.quantity AS quantity
       FROM Movement m
       INNER JOIN \`Order\` o ON o.id = m.orderId
       LEFT JOIN Product p ON p.id = m.productId
       WHERE o.type IN ('import', 'export', 'house', 'trash') ${filter.where}
       ORDER BY o.createdAt DESC, m.rowid DESC`
    ).all(...filter.params) as DbRow[]

    return rows.map((row) => ({
      id: str(row.id),
      date: str(row.date),
      productName: str(row.productName),
      orderType: str(row.orderType),
      quantity: num(row.quantity)
    }))
  }
}
