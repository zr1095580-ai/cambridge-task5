import { Injectable, signal, computed, inject } from '@angular/core';
import { TrainingCenter } from '../models/training-center';
import { trainingCenters } from '../data/training-centers';
@Injectable({ providedIn: 'root' })
export class TrainingCenterService {
  
  private readonly records = signal<TrainingCenter[]>(trainingCenters.map(item => ({ ...item })));
  readonly all = this.records.asReadonly();
  readonly publiclyAccredited = computed(() => this.all().filter(item => item.accreditationStatus === 'Active' ));
  getAll() { return this.all(); }
  getPubliclyAccredited() { return this.publiclyAccredited(); }
  findById(id: number) { return this.all().find(item => item.id === id); }
  add(value: Omit<TrainingCenter, 'id'>): void {
    this.validate(value);
    this.records.update(items => [...items, { ...value, id: Math.max(0, ...items.map(item => item.id)) + 1 }]);
  }
  update(id: number, value: Omit<TrainingCenter, 'id'>): void {
    if (!this.findById(id)) throw new Error('Record not found.');
    this.validate(value);
    this.records.update(items => items.map(item => item.id === id ? { ...value, id } : item));
  }
  withdraw(id: number): void {
    const item = this.findById(id);
    if (item) this.update(id, { ...item, accreditationStatus: 'Inactive' });
  }
  private validate(value: Omit<TrainingCenter, 'id'>): void {
    if (!['Active', 'Inactive'].includes(value.accreditationStatus)) throw new Error('Invalid accreditation status.');
    
  }
}
