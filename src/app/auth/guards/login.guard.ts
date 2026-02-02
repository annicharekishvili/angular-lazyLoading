import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const loginGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');
  const isAdminRequared = route.data?.['isAdmin'];
  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  if (!token) {
    router.navigate(['/']);
    localStorage.clear();
    return false;
  }

  if (isAdminRequared && !isAdmin) {
    router.navigate(['/']);
    localStorage.clear();
    return false;
  }
  return true;
};
