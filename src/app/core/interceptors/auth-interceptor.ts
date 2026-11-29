import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../../environments/environment';
import { Idiomaservice } from '../../services/idiomaservice';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID);

  if (!isPlatformBrowser(platformId)) {
    return next(req);
  }

  if (!req.url.startsWith(environment.base)) {
    return next(req);
  }

  const idioma = inject(Idiomaservice);
  const peticion = req.clone({ setHeaders: { 'Accept-Language': idioma.cabecera() } });
  if (req.url.endsWith('/login')) return next(peticion);

  const token = sessionStorage.getItem('token');
  if (!token) {
    return next(peticion);
  }

  return next(
    peticion.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    }),
  );
};
