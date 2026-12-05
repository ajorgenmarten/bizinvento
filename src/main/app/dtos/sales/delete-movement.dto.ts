import { IsNotEmpty, IsString, IsUUID } from 'class-validator'

export default class DeleteMovementDto {
  @IsNotEmpty()
  @IsString()
  @IsUUID()
  orderId!: string

  @IsNotEmpty()
  @IsString()
  @IsUUID()
  movementId!: string
}
