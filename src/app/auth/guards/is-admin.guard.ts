import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Route, UrlSegment } from '@angular/router';
import { AuthService } from '@auth/services/auht.service';
import { catchError, firstValueFrom } from 'rxjs';

export const IsAdminGuard: CanMatchFn = async (
  route: Route,
  segments: UrlSegment[]
) => {
  const authService = inject(AuthService);

  await firstValueFrom(authService.checkAuthStatus())
  


 return authService.isAdmin(); 
}