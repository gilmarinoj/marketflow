import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { SeedsService } from '../common/seeds/seeds.service';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('SeedScript');
  logger.log('Initializing seeding application context...');
  
  const app = await NestFactory.createApplicationContext(AppModule);
  const seedsService = app.get(SeedsService);

  try {
    await seedsService.runSeeds();
    logger.log('Database seeding completed successfully!');
  } catch (error) {
    logger.error('Database seeding failed!');
    console.error(error);
  } finally {
    await app.close();
    process.exit(0);
  }
}

bootstrap();
