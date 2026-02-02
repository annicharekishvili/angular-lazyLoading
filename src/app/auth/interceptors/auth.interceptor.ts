import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authToken = 'dufhdfuhdfhdjfidjife738438747384734748gr48yh';

  const reqq = req.clone({
    headers: req.headers.set('authorization', authToken),
  });

  return next(reqq);
};
