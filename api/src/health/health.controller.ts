import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import {
  HealthCheck,
  HealthCheckService,
  TypeOrmHealthIndicator,
} from '@nestjs/terminus';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly db: TypeOrmHealthIndicator,
  ) {}

  @Get()
  @HealthCheck()
  async check() {
    const version = process.env.APP_VERSION;
    const gitSha = process.env.GIT_SHA;
    const info = await this.health.check([() => this.db.pingCheck('database')]);
    return {
      status: 'ok',
      version,
      gitSha,
      details: info,
    } as const;
  }
}
