import {Injectable,signal} from '@angular/core';
import {courses} from '../data/courses';
@Injectable({providedIn:'root'}) export class CourseLinksService {readonly records=signal(courses.map(c=>({...c})));}
