import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdmissionSubmissionService } from '../../core/services/admission-submission.service';
import { SchoolPagesContentService } from '../../core/services/school-pages-content.service';
import { SeoService } from '../../core/services/seo.service';
import { ScrollRevealDirective } from '../../shared/scroll-reveal/scroll-reveal.directive';

@Component({
  selector: 'app-admissions-page',
  standalone: true,
  imports: [ReactiveFormsModule, ScrollRevealDirective],
  templateUrl: './admissions.html',
})
export class AdmissionsPage {
  private readonly pages = inject(SchoolPagesContentService);
  private readonly submissions = inject(AdmissionSubmissionService);
  readonly content = this.pages.content;
  readonly loadError = this.pages.loadError;
  readonly isSubmitting = signal(false);
  readonly isSubmitted = signal(false);
  readonly reference = signal('');
  readonly submitError = signal<string | null>(null);

  readonly form = new FormGroup({
    parentName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(80)],
    }),
    childName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(80)],
    }),
    childAge: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(2),
      Validators.max(6),
    ]),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    program: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(300)],
    }),
  });

  constructor() {
    inject(SeoService).setPage(
      'Preschool Admissions in Aliganj',
      'Learn about Playgroup, Nursery, Junior KG and Senior KG admissions at CSDS Junior Junction in Aliganj, Lucknow.',
      '/admissions',
    );
  }

  submitEnquiry(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.getRawValue();
    if (values.childAge === null) {
      this.form.controls.childAge.markAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.submitError.set(null);
    this.submissions.submit({ ...values, age: values.childAge }).subscribe({
      next: (result) => {
        this.reference.set(result.reference);
        this.isSubmitted.set(true);
        this.isSubmitting.set(false);
        this.form.reset();
      },
      error: () => {
        this.submitError.set('We could not prepare your enquiry. Please try again or contact the school directly.');
        this.isSubmitting.set(false);
      },
    });
  }

  startAnotherEnquiry(): void {
    this.isSubmitted.set(false);
    this.reference.set('');
  }
}
