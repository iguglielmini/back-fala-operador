import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { throwError, EMPTY } from 'rxjs';

@Injectable()
export class ErrorsInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError((err) => {
        const ctx = context.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        // Se for uma HttpException, retorna resposta padronizada
        if (err.getStatus && err.getResponse) {
          const status = err.getStatus();
          const exceptionResponse = err.getResponse();
          let message: string;
          if (typeof exceptionResponse === 'string') {
            message = exceptionResponse;
          } else if (
            exceptionResponse &&
            typeof exceptionResponse === 'object' &&
            'message' in exceptionResponse &&
            typeof (exceptionResponse as Record<string, unknown>).message ===
              'string'
          ) {
            message = (exceptionResponse as Record<string, any>).message;
          } else {
            message = 'Erro HTTP';
          }
          response.status(status).json({
            statusCode: status,
            timestamp: new Date().toISOString(),
            path: request.url,
            message,
          });
          return EMPTY;
        }
        // Outros erros são lançados normalmente
        return throwError(() => err);
      }),
    );
  }
}
