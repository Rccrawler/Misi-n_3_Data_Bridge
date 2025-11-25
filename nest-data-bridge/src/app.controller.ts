import { Controller, Get } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Controller()
export class AppController {
  constructor(private readonly dataSource: DataSource) {}

  @Get('db-check')
  async dbCheck() {
    try {
      await this.dataSource.query('SELECT 1');
      return { connected: true };
    } catch (e) {
      return { connected: false, error: e.message };
    }
  }

  @Get('health')
  health() {
    return { status: 'ok', uptime: process.uptime() };
  }
}