import {Injectable,computed,inject} from '@angular/core';
import {TrainingCenterService} from './training-center.service';
import {AuthService} from './auth.service';
@Injectable({providedIn:'root'}) export class CenterContextService {
 private centers=inject(TrainingCenterService); private auth=inject(AuthService);
 readonly selectedId=computed(()=>this.auth.hasRole('TrainingCenter')?this.auth.user()?.trainingCenterId??null:null);
 readonly center=computed(()=>this.centers.findById(this.selectedId()??-1));
}
