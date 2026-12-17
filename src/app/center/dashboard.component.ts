import {Component,inject,computed} from '@angular/core';
import {RouterLink} from '@angular/router';
import {CenterContextService} from '../services/center-context.service';
import {StudentService} from '../services/student.service';
import {CourseService} from '../services/course.service';
import {TrainerService} from '../services/trainer.service';
@Component({standalone:true,imports:[RouterLink],templateUrl:'./dashboard.component.html',styleUrls:['../admin/admin.css']}) export class CenterDashboardComponent {context=inject(CenterContextService);students=inject(StudentService);courses=inject(CourseService);trainers=inject(TrainerService); stats=computed(()=>{const id=this.context.selectedId()??-1;return [{label:'Total students',count:this.students.getByCenter(id).length},{label:'Total courses',count:this.courses.getByCenter(id).length},{label:'Total associated trainers',count:this.trainers.all().filter(t=>t.trainingCenterId===id).length}];});}
