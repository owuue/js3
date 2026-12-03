import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  console.log(`[HTTP] ${req.method} ${req.urlWithParams}`);
  return next(req).pipe(
    catchError(err => {
      console.error(`[HTTP error] ${req.method} ${req.urlWithParams}: ${err.status} ${err.message}`);
      return throwError(() => err);
    }),
  );
};
