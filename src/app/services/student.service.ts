import {CertificateStoreService} from './certificate-store.service';
import { Injectable, signal, inject } from '@angular/core';
import { Student } from '../models/student';
import { students } from '../data/students';
import { TrainingCenterService } from './training-center.service';
import { TrainerService } from './trainer.service';
import { CenterContextService } from './center-context.service';
@Injectable({providedIn:'root'}) export class StudentService {
 private certificateStore=inject(CertificateStoreService); private centers=inject(TrainingCenterService); private context=inject(CenterContextService);
 private records=signal<Student[]>(students.map(x=>({...x}))); readonly all=this.records.asReadonly(); private nextId=Math.max(0,...students.map(x=>x.id))+1;
 getAll(){return this.all();} getByCenter(id:number){return this.all().filter(x=>x.trainingCenterId===id);} findById(id:number){return this.all().find(x=>x.id===id);}
 private scope(id:number){if(this.context.selectedId()!==id || !this.centers.findById(id)) throw new Error('Select the correct center.');}
 private validate(v:Omit<Student,'id'>){this.scope(v.trainingCenterId); if(!v.fullName.trim() || !v.phone.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) throw new Error('Enter valid student details.');}
 add(v:Omit<Student,'id'>){this.validate(v); this.records.update(a=>[...a,{...v,id:this.nextId++}]);}
 update(id:number,v:Omit<Student,'id'>){const old=this.findById(id); if(!old || old.trainingCenterId!==v.trainingCenterId) throw new Error('Record not available in this center.'); this.validate(v); this.records.update(a=>a.map(x=>x.id===id?{...v,id}:x));}
 remove(id:number){if(this.certificateStore.state().certificates.some(c=>c.studentId===id))throw new Error("Cannot remove a record linked to certificates.");const old=this.findById(id); if(!old) throw new Error('Record not found.'); this.scope(old.trainingCenterId); this.records.update(a=>a.filter(x=>x.id!==id));}
}
