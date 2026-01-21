import { DataSource } from 'typeorm';
import { getTypeOrmDataSourceOptions } from './typeorm/typeorm-data-source.config';

export const AppDataSource = new DataSource(getTypeOrmDataSourceOptions());
