import {
  Controller,
  Get,
  Header,
  OnModuleDestroy,
  ServiceUnavailableException,
} from '@nestjs/common';

import { createPool, Pool } from 'mysql2/promise';

@Controller('ai/orientation')
export class AiOrientationController implements OnModuleDestroy {
  private pool?: Pool;

  private getPool(): Pool {
    if (this.pool) {
      return this.pool;
    }

    const user = process.env.ECOROSE_ORIENTATION_USER;
    const password =
      process.env.ECOROSE_ORIENTATION_PASSWORD?.trim();

    if (
      user !== 'ecorose_public_reader_v1' ||
      !password ||
      !process.env.ECOROSE_MYSQL_HOST ||
      !process.env.ECOROSE_MYSQL_DATABASE
    ) {
      throw new Error('Orientation unavailable');
    }

    this.pool = createPool({
      host: process.env.ECOROSE_MYSQL_HOST,
      port: Number(process.env.ECOROSE_MYSQL_PORT || 3306),
      database: process.env.ECOROSE_MYSQL_DATABASE,
      user,
      password,
      connectTimeout: 5000,
      connectionLimit: 4,
      waitForConnections: true,
      queueLimit: 8,
      multipleStatements: false,
    });

    return this.pool;
  }

  @Get()
  @Header('Cache-Control', 'no-store')
  async getOrientation() {
    try {
      const db = this.getPool();

      const [catalogue] = await db.query({
        sql: `
          SELECT id, name, category
          FROM medical_services
          ORDER BY category, name
        `,
        timeout: 5000,
      });

      const [orientations] = await db.query({
        sql: `
          SELECT
            facility_id,
            facility_name,
            facility_type,
            country,
            province,
            city,
            commune,
            address,
            service_id,
            service_name,
            service_category,
            source_url
          FROM v_orientation_public
          ORDER BY city, facility_name, service_name
          LIMIT 100
        `,
        timeout: 5000,
      });

      return {
        service: 'ecorose-ai',
        mode: 'verified-orientation',
        databaseConnected: true,
        catalogue,
        orientations,
        medicalAdvice: false,
        acceptsPatientData: false,
        generativeAiEnabled: false,
      };
    } catch {
      throw new ServiceUnavailableException(
        'Orientation service unavailable',
      );
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool?.end();
  }
}
