import { Client } from 'pg';
import { Logger } from '@nestjs/common';

const logger = new Logger('DatabaseInit');

async function waitForPostgres(
  host: string,
  port: number,
  user: string,
  password: string,
  maxRetries = 30,
  delay = 1000
): Promise<void> {
  for (let i = 0; i < maxRetries; i++) {
    const client = new Client({
      host,
      port,
      user,
      password,
      database: 'postgres',
      connectionTimeoutMillis: 2000,
    });

    try {
      await client.connect();
      await client.query('SELECT 1');
      await client.end();
      return;
    } catch (error) {
      await client.end().catch(() => {});
      if (i < maxRetries - 1) {
        await new Promise((resolve) => setTimeout(resolve, delay));
      } else {
        throw new Error(`PostgreSQL is not ready after ${maxRetries} attempts`);
      }
    }
  }
}

export async function ensureDatabaseExists(): Promise<void> {
  const dbName = process.env.DB_DATABASE || 'product_management';
  const dbHost = process.env.DB_HOST || 'localhost';
  const dbPort = parseInt(process.env.DB_PORT || '5432');
  const dbUser = process.env.DB_USERNAME || 'postgres';
  const dbPassword = process.env.DB_PASSWORD || 'postgres';

  try {
    await waitForPostgres(dbHost, dbPort, dbUser, dbPassword);
  } catch (error) {
    logger.error('PostgreSQL is not available', error);
    return;
  }

  const adminClient = new Client({
    host: dbHost,
    port: dbPort,
    user: dbUser,
    password: dbPassword,
    database: 'postgres',
  });

  try {
    await adminClient.connect();
    
    const result = await adminClient.query(
      `SELECT 1 FROM pg_database WHERE datname = $1`,
      [dbName]
    );

    if (result.rows.length === 0) {
      await adminClient.query(`CREATE DATABASE "${dbName}"`);
      logger.log(`Database "${dbName}" created successfully`);
    } else {
      logger.log(`Database "${dbName}" already exists`);
    }
  } catch (error: any) {
    if (error.code === '42P04') {
      logger.log(`Database "${dbName}" already exists`);
    } else if (error.code === '3D000') {
      logger.log(`Database "${dbName}" does not exist, but will be created by PostgreSQL`);
    } else {
      logger.warn(`Could not check/create database: ${error.message}`);
      logger.log('Continuing anyway - database might be created by PostgreSQL automatically');
    }
  } finally {
    try {
      await adminClient.end();
    } catch (e) {
    }
  }
}
