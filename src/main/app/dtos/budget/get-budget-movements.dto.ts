import { IsNotEmpty, IsNumber, IsOptional, Min } from 'class-validator'

export default class GetBudgetMovementsDto {
  @IsOptional()
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  page?: number
}
