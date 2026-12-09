import { IsIn, IsNotEmpty, IsNumber, IsOptional, IsString, Length, Max, Min } from 'class-validator'
import { ISettings } from '../../types/interfaces'
import { Transform } from 'class-transformer'

export default class SetSettingsDto {
  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  @Max(1000)
  revenue!: number

  @IsOptional()
  @Transform(({ value }) => {
    if (value === undefined || value === '') return undefined
    if (value === null) return null
    return String(value)
  })
  @IsString()
  @Length(6, 6)
  lockPin?: string | null

  @IsString()
  @IsNotEmpty()
  @IsIn(['dark', 'device', 'light'])
  theme!: ISettings['theme']
}
