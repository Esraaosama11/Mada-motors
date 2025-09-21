import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CarInsuranceFormService } from 'src/app/services/car-insurance-form.service';

@Component({
  selector: 'app-addcompensation',
  templateUrl: './addcompensation.component.html',
  styleUrls: ['./addcompensation.component.scss']
})
export class AddcompensationComponent {
  formData = {
    accidentAddress: '',
    accidentDate: '',
    description: ''
  };

  selectedFiles: File[] = [];
  previewImage: string | ArrayBuffer | null = null;
  isLoading = false;

  constructor(
    private carInsuranceFormService: CarInsuranceFormService,
    private router: Router
  ) {}

  onFileSelected(event: any): void {
    const files = event.target.files;
    if (files && files.length > 0) {
      this.selectedFiles = Array.from(files);

      const reader = new FileReader();
      reader.onload = () => {
        this.previewImage = reader.result;
      };
      reader.readAsDataURL(this.selectedFiles[0]);
    }
  }

  removeImage(): void {
    this.selectedFiles = [];
    this.previewImage = null;
  }

  get isFormValid(): boolean {
    return (
      this.formData.accidentAddress.trim() !== '' &&
      this.formData.accidentDate.trim() !== '' &&
      this.formData.description.trim() !== '' &&
      this.selectedFiles.length > 0
    );
  }

  submitClaim(): void {
    if (this.isLoading) return;
    if (!this.isFormValid) {
      alert('❌ يرجى ملء جميع الحقول وإرفاق صورة واحدة على الأقل.');
      return;
    }

    this.isLoading = true;

    const form = new FormData();
    form.append('AccidentAddress', this.formData.accidentAddress);
    form.append('AccidentDate', new Date(this.formData.accidentDate).toISOString());
    form.append('Description', this.formData.description);

    this.selectedFiles.forEach(file => {
      form.append('AccidentImages', file);
    });

    this.carInsuranceFormService.createClaim(form).subscribe({
      next: (res: any) => {
        alert('✅ تم إرسال طلب التعويض بنجاح');
        localStorage.setItem('newClaim', JSON.stringify(res.data));
        this.router.navigate(['/compensations']);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('❌ خطأ أثناء الإرسال:', err);
        alert('حدث خطأ أثناء إرسال طلب التعويض');
        this.isLoading = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/compensations']);
  }

  navigateToDocuments(): void {
    this.submitClaim();
  }
}
