import {Injectable,inject,signal,computed} from '@angular/core';
import {User} from '../models/user';
import {TrainingCenterService} from './training-center.service';
import {TrainerService} from './trainer.service';
@Injectable({providedIn:'root'}) export class AuthService {
 private centers=inject(TrainingCenterService); private trainers=inject(TrainerService);
 private accounts:User[]=[{id:1,username:'admin',password:'Admin123!',role:'Admin'},{id:2,username:'center',password:'Center123!',role:'TrainingCenter',trainingCenterId:1},{id:3,username:'trainer',password:'Trainer123!',role:'Trainer',trainerId:101}];
 private current=signal<User|null>(this.accounts.find(u=>String(u.id)===sessionStorage.getItem('cambridge-session'))??null);
 readonly user=this.current.asReadonly(); readonly authenticated=computed(()=>!!this.user());
 getCurrentUser(){return this.user();} isAuthenticated(){return this.authenticated();} hasRole(role:string){return this.user()?.role===role;}
 dashboard(){return this.hasRole('Admin')?'/admin':this.hasRole('TrainingCenter')?'/center':this.hasRole('Trainer')?'/trainer':'/';}
 login(username:string,password:string){const u=this.accounts.find(a=>a.username.toLowerCase()===username.trim().toLowerCase()&&a.password===password);if(!u)throw new Error('Invalid username or password.');this.current.set(u);sessionStorage.setItem('cambridge-session',String(u.id));}
 logout(){this.current.set(null);sessionStorage.removeItem('cambridge-session');}
 register(username:string,password:string,role:string,entityId:number){username=username.trim();if(!username||password.length<8||this.accounts.some(u=>u.username.toLowerCase()===username.toLowerCase()))throw new Error('Choose a unique username and a password of at least eight characters.');if(role==='TrainingCenter'&&!this.centers.findById(entityId)||role==='Trainer'&&!this.trainers.findById(entityId)||!['TrainingCenter','Trainer'].includes(role))throw new Error('Select a valid account type and record.');this.accounts.push({id:Math.max(...this.accounts.map(u=>u.id))+1,username,password,role,...(role==='Trainer'?{trainerId:entityId}:{trainingCenterId:entityId})});}
}
