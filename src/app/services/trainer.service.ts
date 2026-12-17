import { CourseLinksService } from './course-links.service';
import { Injectable, signal, computed, inject } from '@angular/core';
import { Trainer } from '../models/trainer';
import { trainers } from '../data/trainers';
import { TrainingCenterService } from './training-center.service';
@Injectable({ providedIn: 'root' })
export class TrainerService {
  private readonly links = inject(CourseLinksService);
  private readonly centers = inject(TrainingCenterService);
  private readonly records = signal<Trainer[]>(trainers.map(item => ({ ...item })));
  readonly all = this.records.asReadonly();
  readonly publiclyAccredited = computed(() => this.all().filter(item => item.accreditationStatus === 'Active' && this.centers.publiclyAccredited().some(center => center.id === item.trainingCenterId)));
  getAll() { return this.all(); }
  getPubliclyAccredited() { return this.publiclyAccredited(); }
  findById(id: number) { return this.all().find(item => item.id === id); }
  add(value: Omit<Trainer, 'id'>): void {
    this.validate(value);
    this.records.update(items => [...items, { ...value, id: Math.max(0, ...items.map(item => item.id)) + 1 }]);
  }
  update(id: number, value: Omit<Trainer, 'id'>): void {
    if (!this.findById(id)) throw new Error('Record not found.');
    if (this.links.records().some(c => c.trainerId === id && c.trainingCenterId !== value.trainingCenterId)) throw new Error('Remove or reassign associated courses before moving this trainer.');
    this.validate(value);
    this.records.update(items => items.map(item => item.id === id ? { ...value, id } : item));
  }
  withdraw(id: number): void {
    const item = this.findById(id);
    if (item) this.update(id, { ...item, accreditationStatus: 'Inactive' });
  }
  private validate(value: Omit<Trainer, 'id'>): void {
    if (!['Active', 'Inactive'].includes(value.accreditationStatus)) throw new Error('Invalid accreditation status.');
    if (!this.centers.findById(value.trainingCenterId)) throw new Error("Select an existing training center.");
  }
}
