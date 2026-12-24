import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from '@nestjs/common';
import type { Request, Response } from 'express';
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp(); const response = ctx.getResponse<Response>(); const request = ctx.getRequest<Request>();
    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const raw = exception instanceof HttpException ? exception.getResponse() : 'Internal server error';
    if (status >= 500) this.logger.error(exception instanceof Error ? exception.stack : String(exception));
    const detail = typeof raw === 'string' ? { message: raw } : raw;
    response.status(status).json({ success: false, error: { statusCode: status, ...(typeof detail === 'object' ? detail : {}) }, path: request.url, timestamp: new Date().toISOString() });
  }
}
