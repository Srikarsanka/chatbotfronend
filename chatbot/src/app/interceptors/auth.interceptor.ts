import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Clone the request and add withCredentials so cookies are sent automatically
  const authReq = req.clone({
    withCredentials: true
  });
  return next(authReq);
};
