import { Component, inject } from '@angular/core';
import { TrainingCenterService } from '../services/training-center.service';

@Component({selector:'app-training-centers', standalone:true, templateUrl:'./training-centers.component.html', styleUrl:'./training-centers.component.css'})
export class TrainingCentersComponent {
  private readonly service = inject(TrainingCenterService);
  
  query = '';
  onSearch(event: Event): void { this.query = (event.target as HTMLInputElement).value; }
  get filtered() { return this.service.getPubliclyAccredited().filter(item => item.name.toLowerCase().includes(this.query.trim().toLowerCase())); }
}
