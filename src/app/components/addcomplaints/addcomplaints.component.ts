import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CarInsuranceFormService } from 'src/app/services/car-insurance-form.service';

@Component({
  selector: 'app-addcomplaints',
  templateUrl: './addcomplaints.component.html',
  styleUrls: ['./addcomplaints.component.scss']
})
export class AddcomplaintsComponent {
  formData = {
    branch: '',
    serviceRequiredType: '',
    noPolicy: '',
    companyEntryTime: '',
    serviceDeliveryDate: '',
    complaintDetails: ''
  };
  isLoading = false;
  
  constructor(
    private complaintService: CarInsuranceFormService,
    private router: Router
  ) {}

  submitComplaint(): void {
     if (this.isLoading) return;
    if (!this.formData.companyEntryTime || !this.formData.serviceDeliveryDate) {
      alert('برجاء ملء تواريخ الشكوى والدخول للشركة بشكل صحيح');
      return;
    }
  this.isLoading = true;
    const entryDate = new Date(this.formData.companyEntryTime);
    const deliveryDate = new Date(this.formData.serviceDeliveryDate);

    if (isNaN(entryDate.getTime()) || isNaN(deliveryDate.getTime())) {
      alert('التواريخ غير صالحة. تأكد من إدخالها بشكل صحيح.');
      return;
    }

    const payload = {
      ...this.formData,
      companyEntryTime: entryDate.toISOString(),
      serviceDeliveryDate: deliveryDate.toISOString()
    };

    this.complaintService.createComplaint(payload).subscribe({
      next: (res) => {
        alert('✅ تم إرسال الشكوى بنجاح');
        console.log('Response:', res);

        localStorage.setItem('newComplaintAdded', 'true');
        this.router.navigate(['/complaints']);
         this.isLoading = false;
      },
      error: (err) => {
        console.error('Error:', err);
        alert('حدث خطأ أثناء إرسال الشكوى');
        this.isLoading = false;
      }
    });
  }
  get isFormValid(): boolean {
  return (
    this.formData.branch.trim() !== '' &&
    this.formData.serviceRequiredType.trim() !== '' &&
    this.formData.noPolicy.trim() !== '' &&
    this.formData.companyEntryTime !== '' &&
    this.formData.serviceDeliveryDate !== '' &&
    this.formData.complaintDetails.trim() !== ''
  );
}

}
