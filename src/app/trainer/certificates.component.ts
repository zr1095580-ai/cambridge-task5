import {Component,inject} from '@angular/core';
import {TrainerViewService} from '../services/trainer-view.service';
@Component({standalone:true,styleUrls:['../admin/admin.css'],templateUrl:'./certificates.component.html'}) export class MyCertificatesComponent {view=inject(TrainerViewService);}
