import {Component,inject} from '@angular/core';
import {TrainerViewService} from '../services/trainer-view.service';
@Component({standalone:true,styleUrls:['../admin/admin.css'],templateUrl:'./courses.component.html'}) export class MyCoursesComponent {view=inject(TrainerViewService);}
