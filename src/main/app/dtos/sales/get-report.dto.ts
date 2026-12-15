import { IsDateString, IsIn, IsOptional } from 'class-validator'
import type { ReportType } from '../../types/reports'

export default class GetReportDto {
  @IsIn([
    'daily-sales',
    'product-sales',
    'period-sales',
    'inventory-valuation',
    'inventory-movements'
  ])
  report!: ReportType

  @IsOptional()
  @IsDateString()
  from?: string

  @IsOptional()
  @IsDateString()
  to?: string
}
