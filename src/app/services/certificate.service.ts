import {Injectable,inject,computed} from '@angular/core';
import {CertificateStoreService} from './certificate-store.service';
import {AuthService} from './auth.service';
const workflow=['Submitted','Received','Preparing','Ready for Collection','Collected','Completed'];
@Injectable({providedIn:'root'}) export class CertificateService {
 private store=inject(CertificateStoreService);private auth=inject(AuthService);
 readonly all=computed(()=>this.store.state().certificates);readonly history=computed(()=>this.store.state().history);
 nextAction(id:number){const c=this.all().find(x=>x.id===id);if(!c)return null;const i=workflow.indexOf(c.status);if(i<0||i>=5)return null;const u=this.auth.user();return (i===3?u?.role==='TrainingCenter'&&u.trainingCenterId===c.trainingCenterId:u?.role==='Admin')?workflow[i+1]:null;}
 advance(id:number,target:string){const c=this.all().find(x=>x.id===id);if(!c||!target||this.nextAction(id)!==target)throw new Error('Invalid or unauthorized status transition.');const actorType=this.auth.user()!.role;this.store.state.update(s=>({...s,certificates:s.certificates.map(x=>x.id===id?{...x,status:target}:x),history:[...s.history,{id:s.history.length+1,certificateId:id,actorType,previousStatus:c.status,newStatus:target,changedAt:new Date().toISOString()}]}));}
}
