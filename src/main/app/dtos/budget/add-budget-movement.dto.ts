import { IsIn, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator'
import type { IBudgetMovementType } from '../../types/interfaces'

export default class AddBudgetMovementDto {
  @IsNotEmpty()
  @IsIn(['in', 'out'])
  type!: IBudgetMovementType

  @IsNotEmpty()
  @IsNumber()
  @Min(0.01)
  amount!: number

  @IsOptional()
  @IsString()
  @MaxLength(120)
  description?: string
}
