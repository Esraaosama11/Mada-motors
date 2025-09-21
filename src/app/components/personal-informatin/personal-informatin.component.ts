import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CarInsuranceFormService } from '../../services/car-insurance-form.service';

@Component({
  selector: 'app-personalinformatin',
  templateUrl: './personal-informatin.component.html',
  styleUrls: ['./personal-informatin.component.scss']
})
export class PersonalInformatinComponent implements OnInit {
  CashedInputs: any = {};
  formData: FormData = new FormData();
  isSaving: boolean = false;
  showModal: boolean = false;

  purchaseInvoiceImagePreview: string | ArrayBuffer | null = null;
  drivingLicenseImagePreview: string | ArrayBuffer | null = null;
  frontImageNationalIdPreview: string | ArrayBuffer | null = null;
  backImageNationalIdPreview: string | ArrayBuffer | null = null;

  SelectedpurchaseInvoiceImagePreview: File | null = null;
  SelecteddrivingLicenseImagePreview: File | null = null;
  SelectedfrontImageNationalIdPreview: File | null = null;
  SelectedbackImageNationalIdPreview: File | null = null;

  constructor(
    private router: Router,
    private _ActivatedRoute: ActivatedRoute,
    private carInsuranceFormService: CarInsuranceFormService
  ) { }

  ngOnInit(): void {
    this._ActivatedRoute.queryParams.subscribe((data: any) => {
      this.CashedInputs = data;
    });
  }

  onFileSelected(event: any, field: string): void {
    const file = event.target.files[0];
    if (!file || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      switch (field) {
        case 'purchaseInvoiceImage':
          this.purchaseInvoiceImagePreview = result;
          this.SelectedpurchaseInvoiceImagePreview = file;
          break;
        case 'drivingLicenseImage':
          this.drivingLicenseImagePreview = result;
          this.SelecteddrivingLicenseImagePreview = file;
          break;
        case 'frontImageNationalId':
          this.frontImageNationalIdPreview = result;
          this.SelectedfrontImageNationalIdPreview = file;
          break;
        case 'backImageNationalId':
          this.backImageNationalIdPreview = result;
          this.SelectedbackImageNationalIdPreview = file;
          break;
      }
    };
    reader.readAsDataURL(file);
  }

  removeImage(field: string): void {
    switch (field) {
      case 'purchaseInvoiceImage':
        this.purchaseInvoiceImagePreview = null;
        this.SelectedpurchaseInvoiceImagePreview = null;
        break;
      case 'drivingLicenseImage':
        this.drivingLicenseImagePreview = null;
        this.SelecteddrivingLicenseImagePreview = null;
        break;
      case 'frontImageNationalId':
        this.frontImageNationalIdPreview = null;
        this.SelectedfrontImageNationalIdPreview = null;
        break;
      case 'backImageNationalId':
        this.backImageNationalIdPreview = null;
        this.SelectedbackImageNationalIdPreview = null;
        break;
    }
  }

  submitForm(): void {
    this.isSaving = true;
    this.formData = new FormData();

    if (this.SelectedpurchaseInvoiceImagePreview)
      this.formData.append('PurchaseInvoiceImage', this.SelectedpurchaseInvoiceImagePreview);
    if (this.SelecteddrivingLicenseImagePreview)
      this.formData.append('DrivingLicenseImage', this.SelecteddrivingLicenseImagePreview);
    if (this.SelectedfrontImageNationalIdPreview)
      this.formData.append('FrontImageNationalId', this.SelectedfrontImageNationalIdPreview);
    if (this.SelectedbackImageNationalIdPreview)
      this.formData.append('BackImageNationalId', this.SelectedbackImageNationalIdPreview);
    this.formData.append('Brand', this.CashedInputs.brand ?? '');
    this.formData.append('Model', this.CashedInputs.model || '');
    this.formData.append('Category', this.CashedInputs.category || '');
    this.formData.append('YearOfManufacture', this.CashedInputs.yearOfManufacture || '');
    this.formData.append('EngineType', this.CashedInputs.engineType || '');
    this.formData.append('CarPrice', this.CashedInputs.carPrice || '');
    this.formData.append('CarOffer', this.CashedInputs.offerPrice || '');

    this.carInsuranceFormService.submitForm(this.formData).subscribe({
      next: (response: any) => {
        this.isSaving = false;
        this.showModal = true;
        this.carInsuranceFormService.reset();
        this.formData = new FormData();

        this.purchaseInvoiceImagePreview = null;
        this.drivingLicenseImagePreview = null;
        this.frontImageNationalIdPreview = null;
        this.backImageNationalIdPreview = null;

        this.SelectedpurchaseInvoiceImagePreview = null;
        this.SelecteddrivingLicenseImagePreview = null;
        this.SelectedfrontImageNationalIdPreview = null;
        this.SelectedbackImageNationalIdPreview = null;
      },
      error: (error: any) => {
        this.isSaving = false;
        this.formData = new FormData();
        console.error('❌ حصل خطأ أثناء الإرسال:', error);
      }
    });
  }

  closeModal(): void {
    this.showModal = false;
  }

  closeModalAndNavigate(): void {
    this.showModal = false;
    setTimeout(() => {
      this.router.navigate(['/downloadapp']);
    }, 300);
  }
}
