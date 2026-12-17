import {inject} from '@angular/core';
import {CanActivateFn,Router} from '@angular/router';
import {AuthService} from '../services/auth.service';
export const roleGuard:CanActivateFn=(route)=>{const auth=inject(AuthService),router=inject(Router);return !auth.authenticated()?router.createUrlTree(['/login']):auth.hasRole(route.data['role'])?true:router.parseUrl(auth.dashboard());};
