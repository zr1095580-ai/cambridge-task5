import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, AbstractControl } from '@angular/forms';
import { TrainingCenterService } from '../services/training-center.service';
import { TrainingCenter } from '../models/training-center';

function nonBlank(control: AbstractControl) { return typeof control.value === 'string' && !control.value.trim() ? {blank:true} : null; }
@Component({standalone:true, imports:[ReactiveFormsModule], templateUrl:'./manage-centers.component.html', styleUrl:'./admin.css'})
export class ManageCentersComponent {
 readonly service = inject(TrainingCenterService);
 
 editingId: number | null = null;
 message = ''; error = '';
 readonly form = new FormGroup({ name: new FormControl('', {nonNullable:true, validators:[Validators.required, nonBlank]}),
location: new FormControl('', {nonNullable:true, validators:[Validators.required, nonBlank]}),
description: new FormControl('', {nonNullable:true, validators:[Validators.required, nonBlank]}),
accreditationStatus: new FormControl('Active', {nonNullable:true, validators:[Validators.required]}),
accreditationDate: new FormControl('', {nonNullable:true, validators:[Validators.required]}) });
 edit(item: TrainingCenter) { this.editingId = item.id; this.form.reset(item); this.message=''; this.error=''; }
 cancel() { this.editingId=null; this.form.reset({ name: '', location: '', description: '', accreditationStatus: 'Active', accreditationDate: '' }); this.error=''; }
 save() {
  this.message=''; this.error=''; this.form.markAllAsTouched();
  if (this.form.invalid) return;
  const value = this.form.getRawValue();
  try {
   const record = { ...value, name: value.name.trim(), location: value.location.trim(), description: value.description.trim() };
   if (this.editingId === null) { this.service.add(record); this.message='Training Center added.'; }
   else { this.service.update(this.editingId, record); this.message='Training Center updated.'; }
   this.cancel();
  } catch (error) { this.error = error instanceof Error ? error.message : 'Unable to save.'; }
 }
 withdraw(item: TrainingCenter) {
  if (!window.confirm('Withdraw accreditation for ' + item.name + '?')) return;
  this.service.withdraw(item.id);
  if (this.editingId === item.id) this.cancel();
  this.error=''; this.message='Accreditation withdrawn.';
 }
}
