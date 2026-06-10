import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

@Injectable()
export class PrismaService implements OnModuleInit {
  private client: PrismaClient;

  constructor() { 
    const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });
    this.client = new PrismaClient({ adapter });
  }

  async onModuleInit() {
    await this.client.$connect();
  }

  get db() {
    return this.client;
  }
}