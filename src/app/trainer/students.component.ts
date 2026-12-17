import {Component,inject} from '@angular/core';
import {TrainerViewService} from '../services/trainer-view.service';
@Component({standalone:true,styleUrls:['../admin/admin.css'],templateUrl:'./students.component.html'}) export class MyStudentsComponent {view=inject(TrainerViewService);}
