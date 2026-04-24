import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { UserGender } from 'src/common/enums/user-gender.enum';

export class CreateAuthDto {
  @ApiProperty({ example: 'John Doe', description: 'User full name' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ enum: UserGender, example: UserGender.MALE, description: 'User gender' })
  @IsEnum(UserGender)
  @IsNotEmpty()
  gender: UserGender;

  @ApiProperty({ example: 'user@example.com', description: 'User email address' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'password123', description: 'User password (min 6 characters)', minLength: 6 })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @ApiPropertyOptional({ example: 'https://example.com/photo.jpg', description: 'User profile photo URL' })
  @IsString()
  @IsOptional()
  photo?: string;
}
