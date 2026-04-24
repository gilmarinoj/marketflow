import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpStatus,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  status: {
    statusMsg: string;
    statusCode: number;
    error: string | null;
  };
  meta?: any;
  data: T;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T>> {
    return next.handle().pipe(
      map((res) => {
        // Si la respuesta ya viene con el formato (compatibilidad con servicios no refactorizados)
        if (res && res.status && res.data) {
          return res;
        }

        // Si la respuesta tiene meta (paginación)
        if (res && res.meta && res.data) {
          return {
            status: {
              statusMsg: 'OK',
              statusCode: HttpStatus.OK,
              error: null,
            },
            meta: res.meta,
            data: res.data,
          };
        }

        // Formato estándar para respuestas directas
        return {
          status: {
            statusMsg: 'OK',
            statusCode: HttpStatus.OK,
            error: null,
          },
          data: res,
        };
      }),
    );
  }
}
