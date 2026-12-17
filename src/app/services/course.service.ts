import {CertificateStoreService} from './certificate-store.service';
import { CourseLinksService } from './course-links.service';
import { Injectable, signal, inject } from '@angular/core';
import { Course } from '../models/course';
import { courses } from '../data/courses';
import { TrainingCenterService } from './training-center.service';
import { TrainerService } from './trainer.service';
import { CenterContextService } from './center-context.service';
@Injectable({providedIn:'root'}) export class CourseService {
 private certificateStore=inject(CertificateStoreService); private centers=inject(TrainingCenterService); private context=inject(CenterContextService); private trainers=inject(TrainerService);
 private records=inject(CourseLinksService).records; readonly all=this.records.asReadonly(); private nextId=Math.max(0,...courses.map(x=>x.id))+1;
 getAll(){return this.all();} getByCenter(id:number){return this.all().filter(x=>x.trainingCenterId===id);} findById(id:number){return this.all().find(x=>x.id===id);}
 private scope(id:number){if(this.context.selectedId()!==id || !this.centers.findById(id)) throw new Error('Select the correct center.');}
 private validate(v:Omit<Course,'id'>){this.scope(v.trainingCenterId); if(!v.title.trim() || !v.description.trim() || !Number.isFinite(v.trainingHours) || v.trainingHours<=0 || !v.startDate || !v.endDate || v.endDate<v.startDate) throw new Error('Invalid course details or date order.'); if(this.trainers.findById(v.trainerId)?.trainingCenterId!==v.trainingCenterId) throw new Error('Trainer must belong to this center.');}
 add(v:Omit<Course,'id'>){this.validate(v); this.records.update(a=>[...a,{...v,id:this.nextId++}]);}
 update(id:number,v:Omit<Course,'id'>){const old=this.findById(id); if(!old || old.trainingCenterId!==v.trainingCenterId) throw new Error('Record not available in this center.'); if(old.trainerId!==v.trainerId && this.certificateStore.state().certificates.some(c=>c.courseId===id)) throw new Error("Cannot reassign a course linked to certificates."); this.validate(v); this.records.update(a=>a.map(x=>x.id===id?{...v,id}:x));}
 remove(id:number){if(this.certificateStore.state().certificates.some(c=>c.courseId===id))throw new Error("Cannot remove a record linked to certificates.");const old=this.findById(id); if(!old) throw new Error('Record not found.'); this.scope(old.trainingCenterId); this.records.update(a=>a.filter(x=>x.id!==id));}
}
