import {Component,inject} from '@angular/core';
import {TrainerViewService} from '../services/trainer-view.service';
@Component({standalone:true,styleUrls:['../admin/admin.css'],templateUrl:'./dashboard.component.html'}) export class TrainerDashboardComponent {view=inject(TrainerViewService);}
