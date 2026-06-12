import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from './entities/User';
import { config } from '../utils/config';
import { Note } from './entities/Note';

export const AppDataSource = new DataSource({
  type: config.db.type,
  host: config.db.host,
  port: config.db.port,
  username: config.db.user,
  password: config.db.pass,
  database: config.db.name,
  synchronize: false,
  logging: false,
  entities: [User, Note],
  migrations: ['dist/db/migrations/*.js'],
  subscribers: [],
});
