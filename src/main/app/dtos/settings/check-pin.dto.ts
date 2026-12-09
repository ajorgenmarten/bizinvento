import { IsNotEmpty, IsString, Length } from 'class-validator'

export default class CheckPinDto {
  @IsNotEmpty()
  @IsString()
  @Length(6, 6)
  pin!: string
}
