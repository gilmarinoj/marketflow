import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class RefreshAuthDto {
  @ApiProperty({ description: 'The refresh token obtained during login' })
  @IsString()
  @IsNotEmpty()
  refreshToken: string;
}
