import SQLite from '@/main/commons/services/db'
import { Injectable } from 'electron-injector'
import Order from '../types/classes/order'
import Movement from '../types/classes/movement'
import Product from '../types/classes/product'
import ImportInformation from '../types/classes/import-information'
import { IImportInformation, IMovement, IOrder, IProduct } from '../types/interfaces'

export type GetOrdersReturnType = { results: IOrder[]; totalItems: number }

export type MovementWithProduct = IMovement & { productName: string }

export type GetSalesStatsReturnType = {
  totalRevenue: number
  totalOrders: number
  totalUnits: number
  averageTicket: number
  cashRevenue: number
  cardRevenue: number
}

@Injectable()
export default class SalesRepository {
  constructor(private readonly SQLite: SQLite) {}

  getOrders(page: number, pageSize: number, search = ''): GetOrdersReturnType {
    const term = search.trim()
    const where = term ? `WHERE type = 'export' AND id LIKE ?` : `WHERE type = 'export'`
    const params = term ? [`%${term}%`] : []

    const { totalItems } = this.SQLite.prepare(
      `SELECT COUNT(id) as totalItems FROM \`Order\` ${where}`
    ).get(...params) as { totalItems: number }

    const results = this.SQLite.prepare(
      `SELECT * FROM \`Order\` ${where} ORDER BY createdAt DESC LIMIT ? OFFSET ?`
    ).all(...params, pageSize, page * pageSize) as IOrder[]

    return { results, totalItems }
  }

  getOrderById(id: string): Order | null {
    const order = this.SQLite.prepare('SELECT * FROM `Order` WHERE id = ?').get(id) as IOrder | null
    if (!order) return null
    return Order.fromDatabase(order)
  }

  getMovementOfOrder(id: string): MovementWithProduct[] {
    return this.SQLite.prepare(
      `SELECT m.*, COALESCE(p.name, 'Producto eliminado') as productName
       FROM Movement m
       LEFT JOIN Product p ON p.id = m.productId
       WHERE m.orderId = ?
       ORDER BY p.name ASC`
    ).all(id) as MovementWithProduct[]
  }

  getMovementById(id: string): Movement | null {
    const movement = this.SQLite.prepare('SELECT * FROM Movement WHERE id = ?').get(
      id
    ) as IMovement | null

    if (!movement) return null

    return Movement.fromDatabase(movement)
  }

  getProductById(id: string): Product | null {
    const product = this.SQLite.prepare('SELECT * FROM Product WHERE id = ?').get(
      id
    ) as IProduct | null

    if (!product) return null

    return Product.fromDatabase(product)
  }

  getImportInformationOfProduct(productId: string): ImportInformation[] {
    const result = this.SQLite.prepare(
      `SELECT * FROM ImportInformation
       WHERE productId = ?
       ORDER BY createdAt ASC`
    ).all(productId) as IImportInformation[]

    return result.map((importInformation) => ImportInformation.fromDatabase(importInformation))
  }

  getLastImportCostOfProduct(productId: string): number | null {
    const result = this.SQLite.prepare(
      `SELECT Movement.currentPrice as importCost FROM Movement
       INNER JOIN 'Order' ON Movement.orderId = 'Order'.id
       WHERE Movement.productId = ? AND 'Order'.type = 'import'
       ORDER BY 'Order'.createdAt DESC
       LIMIT 1`
    ).get(productId) as { importCost: number } | undefined

    return result ? result.importCost : null
  }

  deleteOrderTransaction(
    orderId: string,
    movementIds: string[],
    products: Product[],
    importInformations: ImportInformation[],
    newImportInformations: ImportInformation[]
  ): void {
    const updateProductStatement = this.SQLite.prepare(
      'UPDATE Product SET quantity = ?, updatedAt = ? WHERE id = ?'
    )
    const updateImportInformationStatement = this.SQLite.prepare(
      'UPDATE ImportInformation SET quantity = ? WHERE id = ?'
    )
    const addImportInformationStatement = this.SQLite.prepare(
      'INSERT INTO ImportInformation VALUES (@id, @productId, @cost, @quantity, @createdAt)'
    )
    const deleteOrderStatement = this.SQLite.prepare(`DELETE FROM 'Order' WHERE id = ?`)
    const deleteMovementsStatement = movementIds.length
      ? this.SQLite.prepare(
          `DELETE FROM Movement WHERE id IN (${movementIds.map(() => '?').join(', ')})`
        )
      : null

    const transaction = this.SQLite.transaction(() => {
      products.forEach((product) =>
        updateProductStatement.run(product.quantity, product.updatedAt, product.id)
      )
      importInformations.forEach((importInformation) =>
        updateImportInformationStatement.run(importInformation.quantity, importInformation.id)
      )
      newImportInformations.forEach((importInformation) =>
        addImportInformationStatement.run(importInformation.toObject())
      )
      if (deleteMovementsStatement) deleteMovementsStatement.run(...movementIds)
      deleteOrderStatement.run(orderId)
    })

    transaction()
  }

  deleteMovementTransaction(
    movementId: string,
    order: Order,
    products: Product[],
    importInformations: ImportInformation[],
    newImportInformations: ImportInformation[]
  ): void {
    const updateProductStatement = this.SQLite.prepare(
      'UPDATE Product SET quantity = ?, updatedAt = ? WHERE id = ?'
    )
    const updateImportInformationStatement = this.SQLite.prepare(
      'UPDATE ImportInformation SET quantity = ? WHERE id = ?'
    )
    const addImportInformationStatement = this.SQLite.prepare(
      'INSERT INTO ImportInformation VALUES (@id, @productId, @cost, @quantity, @createdAt)'
    )
    const deleteMovementStatement = this.SQLite.prepare('DELETE FROM Movement WHERE id = ?')
    const updateOrderStatement = this.SQLite.prepare(
      `UPDATE 'Order' SET totalPrice = ? WHERE id = ?`
    )

    const transaction = this.SQLite.transaction(() => {
      products.forEach((product) =>
        updateProductStatement.run(product.quantity, product.updatedAt, product.id)
      )
      importInformations.forEach((importInformation) =>
        updateImportInformationStatement.run(importInformation.quantity, importInformation.id)
      )
      newImportInformations.forEach((importInformation) =>
        addImportInformationStatement.run(importInformation.toObject())
      )
      deleteMovementStatement.run(movementId)
      updateOrderStatement.run(order.totalPrice, order.id)
    })

    transaction()
  }

  getStats(): GetSalesStatsReturnType {
    const orderStats = this.SQLite.prepare(
      `SELECT
         COUNT(id) as totalOrders,
         COALESCE(SUM(totalPrice), 0) as totalRevenue,
         COALESCE(SUM(CASE WHEN paymentType = 'cash' THEN totalPrice ELSE 0 END), 0) as cashRevenue,
         COALESCE(SUM(CASE WHEN paymentType = 'card' THEN totalPrice ELSE 0 END), 0) as cardRevenue
       FROM \`Order\`
       WHERE type = 'export'`
    ).get() as Omit<GetSalesStatsReturnType, 'totalUnits' | 'averageTicket'>

    const { totalUnits } = this.SQLite.prepare(
      `SELECT COALESCE(SUM(m.quantity), 0) as totalUnits
       FROM Movement m
       INNER JOIN \`Order\` o ON o.id = m.orderId
       WHERE o.type = 'export'`
    ).get() as { totalUnits: number }

    return {
      ...orderStats,
      totalUnits,
      averageTicket: orderStats.totalOrders ? orderStats.totalRevenue / orderStats.totalOrders : 0
    }
  }
}
