import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SiteConfigService } from '../../core/services/site-config.service';

@Component({
  selector: 'app-enquiry-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './enquiry-modal.html',
  styleUrl: './enquiry-modal.scss',
})
export class EnquiryModalComponent {
  @Input() open = false;
  @Output() readonly closed = new EventEmitter<void>();
  @ViewChild('parentField') private parentField?: ElementRef<HTMLInputElement>;

  readonly configService = inject(SiteConfigService);
  readonly submissionError = signal<string | null>(null);
  readonly form = new FormGroup({
    parentName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(80)],
    }),
    childAge: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\+?[\d\s()-]{7,20}$/)],
    }),
    program: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  @HostListener('document:keydown.escape')
  closeOnEscape(): void {
    if (this.open) {
      this.closed.emit();
    }
  }

  ngOnChanges(): void {
    if (this.open) {
      window.setTimeout(() => this.parentField?.nativeElement.focus());
    }
  }

  dismissFromBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }

  submitEnquiry(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const config = this.configService.config();
    if (!config?.whatsappNumber) {
      this.submissionError.set('WhatsApp contact is unavailable. Please call the school instead.');
      return;
    }

    this.submissionError.set(null);
    const details = this.form.getRawValue();
    const message = [
      `Hello, I'm ${details.parentName}.`,
      `I'd like to enquire about ${details.program} for my child (age ${details.childAge}).`,
      `My phone number is ${details.phone}.`,
    ].join(' ');
    const number = config.whatsappNumber.replace(/\D/g, '');
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    this.form.reset();
    this.closed.emit();
  }
}
