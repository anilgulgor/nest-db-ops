import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const now = Date.now();
    return next.handle().pipe(
      tap(() => {
        const http = context.switchToHttp();
        const req = http.getRequest<{ method: string; url: string }>();
        const res = http.getResponse<{ getHeader?: (name: string) => string }>();
        const requestId = res.getHeader?.('x-request-id');
        const duration = Date.now() - now;
        // Optionally enrich logging here
        // console.log(`${requestId} ${req.method} ${req.url} responded in ${duration}ms`);
      }),
    );
  }
}
