/**
 * MySQL Configuration for OQS
 * Charset: UTF-8mb4 (critical for Chinese support)
 */

import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export function getMySQLConfig(): TypeOrmModuleOptions {
  return {
    type: 'mysql',
    host: process.env.MYSQL_HOST || 'localhost',
    port: parseInt(process.env.MYSQL_PORT || '3306', 10),
    username: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || 'password',
    database: process.env.MYSQL_DATABASE || 'oqs_db',

    // Charset Configuration - CRITICAL for Chinese support
    charset: 'utf8mb4',

    // Synchronization (development only)
    synchronize: process.env.NODE_ENV === 'development',
    dropSchema: false,

    // Logging
    logging: process.env.NODE_ENV === 'development',
    logger: 'advanced-console',

    // Entities and Migrations
    autoLoadEntities: true,
    migrationsRun: true,

    // Connection Options
    extra: {
      connectionLimit: 20,
      waitForConnections: true,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelayMs: 0,
      charset: 'utf8mb4_unicode_ci',
    },

    // Timezone
    timezone: '+08:00',
  };
}

/**
 * MySQL Connection String
 * Format: mysql://user:password@host:port/database
 */
export function getMySQLConnectionString(): string {
  const user = process.env.MYSQL_USER || 'root';
  const password = process.env.MYSQL_PASSWORD || 'password';
  const host = process.env.MYSQL_HOST || 'localhost';
  const port = process.env.MYSQL_PORT || '3306';
  const database = process.env.MYSQL_DATABASE || 'oqs_db';

  return `mysql://${user}:${password}@${host}:${port}/${database}`;
}

/**
 * Charset Verification Query
 * Run this to verify all tables use utf8mb4
 */
export const CHARSET_VERIFICATION_QUERY = `
  SELECT TABLE_NAME, TABLE_COLLATION 
  FROM INFORMATION_SCHEMA.TABLES 
  WHERE TABLE_SCHEMA = DATABASE()
  AND TABLE_COLLATION NOT LIKE 'utf8mb4%';
`;

/**
 * Database Initialization SQL
 * Creates database with proper charset
 */
export const DATABASE_INIT_SQL = `
  CREATE DATABASE IF NOT EXISTS oqs_db 
  CHARACTER SET utf8mb4 
  COLLATE utf8mb4_unicode_ci;
  
  USE oqs_db;
  
  SET NAMES utf8mb4;
  SET CHARACTER SET utf8mb4;
`;

