import {Component,inject} from '@angular/core';
import {RouterLink,RouterLinkActive,RouterOutlet} from '@angular/router';
import {CenterContextService} from '../services/center-context.service';
import {TrainingCenterService} from '../services/training-center.service';
@Component({standalone:true,imports:[RouterLink,RouterLinkActive,RouterOutlet],templateUrl:'./center-shell.component.html',styleUrls:['../admin/admin.css']}) export class CenterShellComponent {context=inject(CenterContextService);centers=inject(TrainingCenterService);}
