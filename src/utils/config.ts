import dotenv from 'dotenv';
dotenv.config();

interface Config {
  server: {
    port: number;
  };
  frontend: {
    origin: string;
  };
  db: {
    type: 'postgres' | 'mysql';
    port: number;
    name: string;
    user: string;
    pass: string;
    host: string;
  };
  jwt: {
    accessSecret: string;
    refreshSecret: string;
  };
}

export const config: Config = {
  server: {
    port: Number(process.env.PORT),
  },
  frontend: {
    origin: process.env.FRONTEND_ORIGIN || '',
  },
  db: {
    type: (process.env.DB_TYPE as 'postgres') || '',
    port: Number(process.env.DB_PORT),
    name: process.env.DB_NAME || '',
    user: process.env.DB_USER || '',
    pass: process.env.DB_PASS || '',
    host: process.env.DB_HOST || '',
  },
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || '',
    refreshSecret: process.env.JWT_REFRESH_SECRET || '',
  },
};
