import { Component, inject } from '@angular/core';
import { TrainerService } from '../services/trainer.service';
import { TrainingCenterService } from '../services/training-center.service';
@Component({selector:'app-trainers', standalone:true, templateUrl:'./trainers.component.html', styleUrl:'./trainers.component.css'})
export class TrainersComponent {
  private readonly service = inject(TrainerService);
  private readonly centers = inject(TrainingCenterService); centerName(id: number): string { return this.centers.findById(id)?.name ?? ""; }
  query = '';
  onSearch(event: Event): void { this.query = (event.target as HTMLInputElement).value; }
  get filtered() { return this.service.getPubliclyAccredited().filter(item => item.name.toLowerCase().includes(this.query.trim().toLowerCase())); }
}
