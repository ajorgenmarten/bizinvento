import SQLite from '@/main/commons/services/db'
import { Injectable } from 'electron-injector'
import BudgetMovement from '../types/classes/budget-movement'
import { IBudgetMovement } from '../types/interfaces'
import { RunResult } from 'better-sqlite3'

export type GetBudgetMovementsReturnType = {
  results: IBudgetMovement[]
  totalItems: number
}

export type GetBudgetStatsReturnType = {
  balance: number
  totalIn: number
  totalOut: number
  totalMovements: number
}

@Injectable()
export default class BudgetMovementRepository {
  constructor(private readonly SQLite: SQLite) {}

  addBudgetMovement(budgetMovement: BudgetMovement): RunResult {
    return this.SQLite.prepare(
      'INSERT INTO BudgetMovement VALUES (@id, @amount, @type, @description, @createdAt)'
    ).run(budgetMovement.toObject())
  }

  getBudgetMovements(page: number, pageSize: number): GetBudgetMovementsReturnType {
    const { totalItems } = this.SQLite.prepare(
      'SELECT COUNT(id) as totalItems FROM BudgetMovement'
    ).get() as { totalItems: number }

    const results = this.SQLite.prepare(
      `SELECT * FROM BudgetMovement
       ORDER BY createdAt DESC, rowid DESC
       LIMIT ? OFFSET ?`
    ).all(pageSize, page * pageSize) as IBudgetMovement[]

    return { results, totalItems }
  }

  getBudgetStats(): GetBudgetStatsReturnType {
    const totals = this.SQLite.prepare(
      `SELECT
         COALESCE(SUM(CASE WHEN type = 'in' THEN amount ELSE 0 END), 0) as totalIn,
         COALESCE(SUM(CASE WHEN type = 'out' THEN amount ELSE 0 END), 0) as totalOut,
         COUNT(id) as totalMovements
       FROM BudgetMovement`
    ).get() as Omit<GetBudgetStatsReturnType, 'balance'>

    return { ...totals, balance: totals.totalIn - totals.totalOut }
  }
}
