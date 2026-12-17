import { Component, inject, computed } from '@angular/core';
import { TrainingCenterService } from '../services/training-center.service';
import { TrainerService } from '../services/trainer.service';
@Component({standalone:true, templateUrl:'./dashboard.component.html', styleUrl:'./admin.css'})
export class AdminDashboardComponent {
 private readonly centers = inject(TrainingCenterService);
 private readonly trainers = inject(TrainerService);
 readonly stats = computed(() => {
  const c = this.centers.all(), t = this.trainers.all();
  return [{label:'Total training centers',value:c.length},{label:'Active training centers',value:c.filter(x=>x.accreditationStatus==='Active').length},{label:'Inactive training centers',value:c.filter(x=>x.accreditationStatus==='Inactive').length},{label:'Total trainers',value:t.length},{label:'Active trainers',value:t.filter(x=>x.accreditationStatus==='Active').length},{label:'Inactive trainers',value:t.filter(x=>x.accreditationStatus==='Inactive').length}];
 });
}