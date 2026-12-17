import { Component, inject, signal, computed, effect } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CourseService } from '../services/course.service';
import { CenterContextService } from '../services/center-context.service';
import { TrainerService } from '../services/trainer.service';
import { Course } from '../models/course';
@Component({standalone:true,imports:[ReactiveFormsModule],templateUrl:'./manage-courses.component.html',styleUrls:['../admin/admin.css']})
export class ManageCoursesComponent {
 context=inject(CenterContextService); service=inject(CourseService); trainers=inject(TrainerService); search=signal(''); error=signal(''); editing=signal<number|null>(null);
 availableTrainers=computed(()=>this.trainers.all().filter(t=>t.trainingCenterId===this.context.selectedId()));
 rows=computed(()=>this.service.getByCenter(this.context.selectedId() ?? -1).filter(x=>x.title.toLowerCase().includes(this.search().trim().toLowerCase())));
 form=new FormGroup({title:new FormControl('',{nonNullable:true,validators:[Validators.required]}), description:new FormControl('',{nonNullable:true,validators:[Validators.required]}), trainerId:new FormControl(0,{nonNullable:true,validators:[Validators.required,Validators.min(1)]}), trainingHours:new FormControl(1,{nonNullable:true,validators:[Validators.required,Validators.min(Number.MIN_VALUE)]}), startDate:new FormControl('',{nonNullable:true,validators:[Validators.required]}), endDate:new FormControl('',{nonNullable:true,validators:[Validators.required]})});
 constructor(){effect(()=>{this.context.selectedId(); this.reset(); this.search.set('');});}
 reset(){this.form.reset();this.editing.set(null);this.error.set('');}
 edit(x:Course){if(x.trainingCenterId!==this.context.selectedId())return;this.editing.set(x.id);this.form.patchValue(x);this.error.set('');}
 save(){this.error.set('');this.form.markAllAsTouched();const id=this.context.selectedId();if(id===null || this.form.invalid)return;const v=this.form.getRawValue();if(v.endDate<v.startDate){this.error.set('End date must not precede start date.');return;}try{const record={...v,trainingCenterId:id};const edit=this.editing();if(edit===null)this.service.add(record);else this.service.update(edit,record);this.reset();}catch(e){this.error.set(e instanceof Error?e.message:'Unable to save.');}}
 remove(x:Course){if(x.trainingCenterId!==this.context.selectedId() || !confirm('Remove this course?'))return;try{this.service.remove(x.id);if(this.editing()===x.id)this.reset();}catch(e){this.error.set(e instanceof Error?e.message:'Unable to remove.');}}
}
