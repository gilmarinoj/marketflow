import { DataSource, DataSourceOptions } from 'typeorm';
import * as path from 'path';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
import { ConfigModule, ConfigService } from '@nestjs/config';

// Reutilizamos el sistema de carga de NestJS para compatibilidad con CLI
if (!process.env.DB_HOST) {
  ConfigModule.forRoot({
    envFilePath: `.env.${process.env.NODE_ENV?.trim() || 'development'}`,
  });
}

const configService = new ConfigService();

export const DataSourceConfig: DataSourceOptions = {
  type: 'postgres',
  host: configService.get('DB_HOST'),
  port: +configService.get('DB_PORT'),
  username: configService.get('POSTGRES_USER'),
  password: configService.get('POSTGRES_PASSWORD'),
  database: configService.get('POSTGRES_DB'),
  entities: [path.join(__dirname, './../../**/**/*.entity{.ts,.js}')],
  migrations: [path.join(__dirname, './../../migrations/*{.ts,.js}')],
  synchronize: false,
  migrationsRun: true,
  logging: false,
  namingStrategy: new SnakeNamingStrategy(),
};

export const AppDS = new DataSource(DataSourceConfig);
