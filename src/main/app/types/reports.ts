export type ReportType =
  'daily-sales' | 'product-sales' | 'period-sales' | 'inventory-valuation' | 'inventory-movements'

export type DailySalesSummary = {
  grossTotal: number
  netTotal: number
  cashTotal: number
  cardTotal: number
  orders: number
}

export type DailySalesRow = {
  date: string
  grossTotal: number
  netTotal: number
  cashTotal: number
  cardTotal: number
  orders: number
}

export type DailySalesReport = {
  summary: DailySalesSummary
  rows: DailySalesRow[]
}

export type ProductSalesRow = {
  productId: string
  productName: string
  quantity: number
  averagePrice: number
  total: number
}

export type PeriodSalesRow = {
  period: string
  orders: number
  quantity: number
  total: number
}

export type PeriodComparison = {
  label: string
  total: number
  orders: number
}

export type PeriodSalesReport = {
  byDay: PeriodSalesRow[]
  byWeek: PeriodSalesRow[]
  byMonth: PeriodSalesRow[]
  topDays: PeriodSalesRow[]
  comparison: { previous: PeriodComparison; current: PeriodComparison }
}

export type InventoryValuationRow = {
  productId: string
  productName: string
  quantity: number
  unitCost: number
  total: number
}

export type InventoryMovementRow = {
  id: string
  date: string
  productName: string
  orderType: string
  quantity: number
}

export type ReportData =
  | DailySalesReport
  | ProductSalesRow[]
  | PeriodSalesReport
  | InventoryValuationRow[]
  | InventoryMovementRow[]
