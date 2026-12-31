import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const verificacionGuard: CanActivateFn = () => {
  const router = inject(Router);
  const estaVerificado = sessionStorage.getItem('yondu_verificado') === 'true';

  if (estaVerificado) {
    return true;
  }

  return router.createUrlTree(['/verificacion']);
};
