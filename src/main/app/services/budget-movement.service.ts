import { Injectable } from 'electron-injector'
import Order from '../types/classes/order'
import BudgetMovement from '../types/classes/budget-movement'
import BudgetMovementRepository, {
  GetBudgetMovementsReturnType,
  GetBudgetStatsReturnType
} from '../repositories/budget-movement'
import AddBudgetMovementDto from '../dtos/budget/add-budget-movement.dto'
import GetBudgetMovementsDto from '../dtos/budget/get-budget-movements.dto'

@Injectable()
export default class BudgetMovementService {
  constructor(private readonly BudgetMovementRepository: BudgetMovementRepository) {}

  registerPOSSale(order: Order): void {
    const budgetMovement = BudgetMovement.new('in', order.totalPrice, 'Punto de venta')
    this.BudgetMovementRepository.addBudgetMovement(budgetMovement)
  }

  getBudgetMovements(data: GetBudgetMovementsDto): GetBudgetMovementsReturnType {
    const pageSize = 20
    const page = data.page || 0
    return this.BudgetMovementRepository.getBudgetMovements(page, pageSize)
  }

  getBudgetStats(): GetBudgetStatsReturnType {
    return this.BudgetMovementRepository.getBudgetStats()
  }

  addBudgetMovement(data: AddBudgetMovementDto): void {
    if (data.type === 'out') {
      const { balance } = this.BudgetMovementRepository.getBudgetStats()
      if (data.amount > balance + Number.EPSILON)
        throw new Error('No hay suficiente presupuesto en la caja')
    }

    const description =
      data.description?.trim() ||
      (data.type === 'in' ? 'Entrada manual de presupuesto' : 'Salida manual de presupuesto')

    this.BudgetMovementRepository.addBudgetMovement(
      BudgetMovement.new(data.type, data.amount, description)
    )
  }
}
