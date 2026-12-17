import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, AbstractControl } from '@angular/forms';
import { TrainerService } from '../services/trainer.service';
import { Trainer } from '../models/trainer';
import { TrainingCenterService } from "../services/training-center.service";
function nonBlank(control: AbstractControl) { return typeof control.value === 'string' && !control.value.trim() ? {blank:true} : null; }
@Component({standalone:true, imports:[ReactiveFormsModule], templateUrl:'./manage-trainers.component.html', styleUrl:'./admin.css'})
export class ManageTrainersComponent {
 readonly service = inject(TrainerService);
 readonly centers = inject(TrainingCenterService); centerName(id:number) { return this.centers.findById(id)?.name ?? "Unknown center"; }
 editingId: number | null = null;
 message = ''; error = '';
 readonly form = new FormGroup({ name: new FormControl('', {nonNullable:true, validators:[Validators.required, nonBlank]}),
specialization: new FormControl('', {nonNullable:true, validators:[Validators.required, nonBlank]}),
trainingCenterId: new FormControl(0, {nonNullable:true, validators:[Validators.required, Validators.min(1)]}),
accreditationStatus: new FormControl('Active', {nonNullable:true, validators:[Validators.required]}),
accreditationDate: new FormControl('', {nonNullable:true, validators:[Validators.required]}) });
 edit(item: Trainer) { this.editingId = item.id; this.form.reset(item); this.message=''; this.error=''; }
 cancel() { this.editingId=null; this.form.reset({ name: '', specialization: '', trainingCenterId: 0, accreditationStatus: 'Active', accreditationDate: '' }); this.error=''; }
 save() {
  this.message=''; this.error=''; this.form.markAllAsTouched();
  if (this.form.invalid) return;
  const value = this.form.getRawValue();
  try {
   const record = { ...value, name: value.name.trim(), specialization: value.specialization.trim() };
   if (this.editingId === null) { this.service.add(record); this.message='Trainer added.'; }
   else { this.service.update(this.editingId, record); this.message='Trainer updated.'; }
   this.cancel();
  } catch (error) { this.error = error instanceof Error ? error.message : 'Unable to save.'; }
 }
 withdraw(item: Trainer) {
  if (!window.confirm('Withdraw accreditation for ' + item.name + '?')) return;
  this.service.withdraw(item.id);
  if (this.editingId === item.id) this.cancel();
  this.error=''; this.message='Accreditation withdrawn.';
 }
}
