import { Injectable } from 'electron-injector'
import GetOrdersDto from '../dtos/sales/get-orders.dto'
import SalesRepository, {
  GetOrdersReturnType,
  GetSalesStatsReturnType,
  MovementWithProduct
} from '../repositories/sales'
import GetMovementsOfOrderDto from '../dtos/sales/get-movements-of-order.dto'
import DeleteOrderDto from '../dtos/sales/delete-order.dto'
import DeleteMovementDto from '../dtos/sales/delete-movement.dto'
import { IMovement } from '../types/interfaces'
import Product from '../types/classes/product'
import ImportInformation from '../types/classes/import-information'

type ProductRestoration = {
  products: Product[]
  importInformations: ImportInformation[]
  newImportInformations: ImportInformation[]
}

@Injectable()
export default class SalesService {
  constructor(private readonly SalesRepository: SalesRepository) {}

  getOrders(data: GetOrdersDto): GetOrdersReturnType {
    const pageSize = 20
    const page = data.page || 0
    return this.SalesRepository.getOrders(page, pageSize, data.search)
  }

  getMovementsOfOrders(data: GetMovementsOfOrderDto): MovementWithProduct[] {
    const order = this.SalesRepository.getOrderById(data.orderId)
    if (!order) throw new Error(`Orden no encontrada`)

    return this.SalesRepository.getMovementOfOrder(order.id)
  }

  deleteOrder(data: DeleteOrderDto): void {
    const order = this.SalesRepository.getOrderById(data.orderId)
    if (!order) throw new Error('Orden no encontrada')
    if (order.type !== 'export') throw new Error('Solo se pueden eliminar órdenes de venta')

    const movements = this.SalesRepository.getMovementOfOrder(order.id)
    const restoration = this.buildProductRestoration(movements)

    this.SalesRepository.deleteOrderTransaction(
      order.id,
      movements.map((movement) => movement.id),
      restoration.products,
      restoration.importInformations,
      restoration.newImportInformations
    )
  }

  deleteMovement(data: DeleteMovementDto): void {
    const movement = this.SalesRepository.getMovementById(data.movementId)
    if (!movement) throw new Error('Movimiento no encontrado')

    if (movement.orderId !== data.orderId)
      throw new Error('El movimiento no pertenece a la orden indicada')

    const order = this.SalesRepository.getOrderById(data.orderId)
    if (!order) throw new Error('Orden no encontrada')
    if (order.type !== 'export') throw new Error('Solo se pueden eliminar movimientos de venta')

    const restoration = this.buildProductRestoration([movement])
    order.restToTotalPrice(movement.currentPrice * movement.quantity)

    this.SalesRepository.deleteMovementTransaction(
      movement.id,
      order,
      restoration.products,
      restoration.importInformations,
      restoration.newImportInformations
    )
  }

  getStats(): GetSalesStatsReturnType {
    return this.SalesRepository.getStats()
  }

  /**
   * Agrupa las cantidades de los movimientos por producto, las devuelve
   * al inventario y restaura su información de importación. La cantidad
   * se devuelve al lote de importación más antiguo, que es el primero
   * que se descuenta al registrar una venta.
   */
  private buildProductRestoration(movements: IMovement[]): ProductRestoration {
    const quantitiesByProduct = new Map<string, number>()

    for (const movement of movements)
      quantitiesByProduct.set(
        movement.productId,
        (quantitiesByProduct.get(movement.productId) ?? 0) + movement.quantity
      )

    const products: Product[] = []
    const importInformations: ImportInformation[] = []
    const newImportInformations: ImportInformation[] = []

    for (const [productId, quantity] of quantitiesByProduct) {
      const product = this.SalesRepository.getProductById(productId)
      if (!product) continue

      product.addQuantity(quantity)
      products.push(product)

      const productImportInformations = this.SalesRepository.getImportInformationOfProduct(
        product.id
      )
      const oldestImportInformation = productImportInformations[0]

      if (oldestImportInformation) {
        oldestImportInformation.addQuantity(quantity)
        importInformations.push(oldestImportInformation)
        continue
      }

      const cost = this.SalesRepository.getLastImportCostOfProduct(product.id) ?? 0
      newImportInformations.push(ImportInformation.new(product, cost, quantity))
    }

    return { products, importInformations, newImportInformations }
  }
}
