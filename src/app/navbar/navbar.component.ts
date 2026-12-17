import {AuthService} from '../services/auth.service';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
@Component({selector:'app-navbar', standalone:true, imports:[RouterLink, RouterLinkActive], templateUrl:'./navbar.component.html', styleUrl:'./navbar.component.css'})
export class NavbarComponent {
 auth=inject(AuthService);private router=inject(Router);logout(){this.auth.logout();this.router.navigateByUrl('/');}

}
