import {Injectable,inject,computed} from '@angular/core';
import {CertificateStoreService} from './certificate-store.service';
import {AuthService} from './auth.service';
import {CourseService} from './course.service';
import {StudentService} from './student.service';
@Injectable({providedIn:'root'}) export class CertificateRequestService {
 private store=inject(CertificateStoreService);private auth=inject(AuthService);private courses=inject(CourseService);private students=inject(StudentService);
 readonly all=computed(()=>this.store.state().requests);
 submit(courseId:number,studentIds:number[]){const u=this.auth.user(),center=u?.trainingCenterId;if(u?.role!=='TrainingCenter'||center===undefined||this.courses.findById(courseId)?.trainingCenterId!==center||!studentIds.length||new Set(studentIds).size!==studentIds.length||studentIds.some(id=>this.students.findById(id)?.trainingCenterId!==center))throw new Error('Select a valid course and distinct students from your center.');const now=new Date().toISOString();this.store.state.update(s=>{const id=Math.max(0,...s.requests.map(r=>r.id))+1;const first=Math.max(0,...s.certificates.map(c=>c.id))+1;return {...s,requests:[...s.requests,{id,trainingCenterId:center,courseId,studentIds:[...studentIds],requestedAt:now}],certificates:[...s.certificates,...studentIds.map((studentId,i)=>({id:first+i,requestId:id,trainingCenterId:center,courseId,studentId,status:'Submitted',createdAt:now}))]};});}
}
