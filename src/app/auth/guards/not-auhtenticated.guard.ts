import { inject } from '@angular/core';
import { CanMatchFn, Route, Router, UrlSegment } from '@angular/router';
import { AuthService } from '@auth/services/auht.service';
import { firstValueFrom } from 'rxjs';

export const NotAuthenticatedGuard: CanMatchFn = async(
    route: Route,
    segments: UrlSegment[]
) => {

    const auhtService = inject(AuthService)
    const router = inject(Router)

    const isAuthenticated =  await firstValueFrom(auhtService.checkAuthStatus()) 
   
    if(isAuthenticated){
        router.navigateByUrl('/')
        return false
    }

    console.log('NotAuthenticatedGuard')
    return true;
}