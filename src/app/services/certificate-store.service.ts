import {Injectable,signal} from '@angular/core';
import {Certificate,CertificateRequest,CertificateStatusHistory} from '../models/certificate';
@Injectable({providedIn:'root'}) export class CertificateStoreService {readonly state=signal<{requests:CertificateRequest[];certificates:Certificate[];history:CertificateStatusHistory[]}>({requests:[],certificates:[],history:[]});}
