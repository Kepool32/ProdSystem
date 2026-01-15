import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Молоко 2.5%' })
  @IsString()
  @IsNotEmpty()
  name: string;
}
