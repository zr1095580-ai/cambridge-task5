import { Component, inject, signal, computed, effect } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { StudentService } from '../services/student.service';
import { CenterContextService } from '../services/center-context.service';
import { TrainerService } from '../services/trainer.service';
import { Student } from '../models/student';
@Component({standalone:true,imports:[ReactiveFormsModule],templateUrl:'./manage-students.component.html',styleUrls:['../admin/admin.css']})
export class ManageStudentsComponent {
 context=inject(CenterContextService); service=inject(StudentService); trainers=inject(TrainerService); search=signal(''); error=signal(''); editing=signal<number|null>(null);
 availableTrainers=computed(()=>this.trainers.all().filter(t=>t.trainingCenterId===this.context.selectedId()));
 rows=computed(()=>this.service.getByCenter(this.context.selectedId() ?? -1).filter(x=>x.fullName.toLowerCase().includes(this.search().trim().toLowerCase())));
 form=new FormGroup({fullName:new FormControl('',{nonNullable:true,validators:[Validators.required]}), email:new FormControl('',{nonNullable:true,validators:[Validators.required,Validators.email]}), phone:new FormControl('',{nonNullable:true,validators:[Validators.required]})});
 constructor(){effect(()=>{this.context.selectedId(); this.reset(); this.search.set('');});}
 reset(){this.form.reset();this.editing.set(null);this.error.set('');}
 edit(x:Student){if(x.trainingCenterId!==this.context.selectedId())return;this.editing.set(x.id);this.form.patchValue(x);this.error.set('');}
 save(){this.error.set('');this.form.markAllAsTouched();const id=this.context.selectedId();if(id===null || this.form.invalid)return;const v=this.form.getRawValue();try{const record={...v,trainingCenterId:id};const edit=this.editing();if(edit===null)this.service.add(record);else this.service.update(edit,record);this.reset();}catch(e){this.error.set(e instanceof Error?e.message:'Unable to save.');}}
 remove(x:Student){if(x.trainingCenterId!==this.context.selectedId() || !confirm('Remove this student?'))return;try{this.service.remove(x.id);if(this.editing()===x.id)this.reset();}catch(e){this.error.set(e instanceof Error?e.message:'Unable to remove.');}}
}
