import { Controller, OnInvoke, Payload } from 'electron-injector'
import BudgetMovementService from '../services/budget-movement.service'
import AddBudgetMovementDto from '../dtos/budget/add-budget-movement.dto'
import GetBudgetMovementsDto from '../dtos/budget/get-budget-movements.dto'
import {
  type GetBudgetMovementsReturnType,
  type GetBudgetStatsReturnType
} from '../repositories/budget-movement'

@Controller('budget')
export default class BudgetMovementController {
  constructor(private readonly BudgetMovementService: BudgetMovementService) {}

  @OnInvoke('movements')
  getBudgetMovements(@Payload() payload: GetBudgetMovementsDto): GetBudgetMovementsReturnType {
    return this.BudgetMovementService.getBudgetMovements(payload)
  }

  @OnInvoke('stats')
  getBudgetStats(): GetBudgetStatsReturnType {
    return this.BudgetMovementService.getBudgetStats()
  }

  @OnInvoke('add')
  addBudgetMovement(@Payload() payload: AddBudgetMovementDto): void {
    return this.BudgetMovementService.addBudgetMovement(payload)
  }
}
