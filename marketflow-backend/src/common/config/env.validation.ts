import { plainToInstance } from 'class-transformer';
import { IsEnum, IsNumber, IsString, Max, Min, validateSync } from 'class-validator';

enum Environment {
  Development = 'development',
  Production = 'production',
  Test = 'test',
}

class EnvironmentVariables {
  @IsEnum(Environment)
  NODE_ENV: Environment = Environment.Development;

  @IsNumber()
  @Min(0)
  @Max(65535)
  PORT: number = 3000;

  @IsString()
  DB_HOST: string;

  @IsNumber()
  @Min(0)
  @Max(65535)
  DB_PORT: number = 5432;

  @IsString()
  POSTGRES_DB: string;

  @IsString()
  POSTGRES_USER: string;

  @IsString()
  POSTGRES_PASSWORD: string;

  @IsString()
  JWT_SECRET: string;

  @IsString()
  ALLOWED_ORIGINS: string = '*';
}

export function validateEnv(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(
    EnvironmentVariables,
    config,
    { enableImplicitConversion: true },
  );
  
  const errors = validateSync(validatedConfig, { skipMissingProperties: false });

  if (errors.length > 0) {
    const errorMessages = errors.map(err => {
      const constraints = err.constraints ? Object.values(err.constraints).join(', ') : 'Unknown error';
      return `${err.property}: ${constraints}`;
    });
    console.error('❌ Environment validation failed:');
    errorMessages.forEach(msg => console.error(`   - ${msg}`));
    throw new Error(`Environment validation failed:\n${errorMessages.join('\n')}`);
  }
  
  return validatedConfig;
}
