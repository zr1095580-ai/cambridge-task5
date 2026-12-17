import {Component,inject,computed} from '@angular/core';
import {CenterContextService} from '../services/center-context.service';
import {TrainerService} from '../services/trainer.service';
@Component({standalone:true,templateUrl:'./associated-trainers.component.html',styleUrls:['../admin/admin.css']}) export class AssociatedTrainersComponent {context=inject(CenterContextService);service=inject(TrainerService);rows=computed(()=>this.service.all().filter(t=>t.trainingCenterId===this.context.selectedId()));}
