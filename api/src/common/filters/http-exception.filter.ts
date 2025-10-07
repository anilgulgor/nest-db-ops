import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger: Logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    const requestId = response.getHeader?.('x-request-id');

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? (exception.getResponse() as any)
        : 'Internal server error';

    const errorBody = {
      success: false,
      timestamp: new Date().toISOString(),
      path: request?.originalUrl ?? request?.url,
      requestId,
      statusCode: status,
      error:
        typeof message === 'string' ? message : (message?.message ?? message),
      details: typeof message === 'object' ? message : undefined,
    } as const;

    this.logger.error(
      `${request?.method} ${request?.url} -> ${status} ${JSON.stringify(
        errorBody,
      )}`,
    );
    response.status(status).json(errorBody);
  }
}
