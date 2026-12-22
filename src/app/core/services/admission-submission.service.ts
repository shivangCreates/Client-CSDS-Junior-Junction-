import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

export interface AdmissionEnquiry {
  parentName: string;
  childName: string;
  age: number;
  phone: string;
  email: string;
  program: string;
  message: string;
}

export interface AdmissionSubmissionResult {
  reference: string;
}

@Injectable({ providedIn: 'root' })
export class AdmissionSubmissionService {
  submit(enquiry: AdmissionEnquiry): Observable<AdmissionSubmissionResult> {
    if (!enquiry.parentName.trim() || !enquiry.childName.trim() || !enquiry.program.trim()) {
      throw new Error('Parent name, child name, and program are required.');
    }

    return of({
      reference: `JJ-${Date.now().toString(36).toUpperCase()}`,
    }).pipe(delay(450));
  }
}
