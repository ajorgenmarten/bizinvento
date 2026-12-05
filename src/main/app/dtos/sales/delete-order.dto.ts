import { IsNotEmpty, IsString, IsUUID } from 'class-validator'

export default class DeleteOrderDto {
  @IsNotEmpty()
  @IsString()
  @IsUUID()
  orderId!: string
}
