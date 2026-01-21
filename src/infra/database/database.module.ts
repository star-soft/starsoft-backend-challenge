import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UnitOfWork } from './transactions/unit-of-work';
import { TypeOrmService } from './typeorm/typeorm.service';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useClass: TypeOrmService,
    }),
  ],
  providers: [
    TypeOrmService,
    UnitOfWork,
  ],
  exports: [
    TypeOrmModule,
    TypeOrmService,
    UnitOfWork,
  ],
})
export class DatabaseModule {}
