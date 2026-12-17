import {Injectable,computed,inject} from '@angular/core';
import {AuthService} from './auth.service';
import {TrainerService} from './trainer.service';
@Injectable({providedIn:'root'}) export class TrainerContextService {private auth=inject(AuthService);private trainers=inject(TrainerService);readonly selectedId=computed(()=>this.auth.hasRole('Trainer')?this.auth.user()?.trainerId??null:null);readonly trainer=computed(()=>this.trainers.findById(this.selectedId()??-1));}
