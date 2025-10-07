import { HealthCheckService, TypeOrmHealthIndicator } from '@nestjs/terminus';
export declare class HealthController {
    private readonly health;
    private readonly db;
    constructor(health: HealthCheckService, db: TypeOrmHealthIndicator);
    check(): Promise<{
        readonly status: "ok";
        readonly version: string | undefined;
        readonly gitSha: string | undefined;
        readonly details: import("@nestjs/terminus").HealthCheckResult;
    }>;
}
