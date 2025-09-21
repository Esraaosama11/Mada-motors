import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CarInsuranceFormService } from 'src/app/services/car-insurance-form.service'; // تأكدي من المسار

@Component({
  selector: 'app-documentwallet',
  templateUrl: './documentwallet.component.html',
  styleUrls: ['./documentwallet.component.scss']
})
export class DocumentwalletComponent implements OnInit {
  documents: any[] = [];
  noDocuments: boolean = false;
  loading: boolean = false;

  constructor(
    private insuranceService: CarInsuranceFormService,
    private router: Router
  ) { }



  loadDocuments(): void {
    this.loading = true
    this.insuranceService.getUserCarInsurance().subscribe({
      next: (res) => {
        this.loading = false
        this.documents = res.data || [];
        console.log('📄 documents:', this.documents);
        this.noDocuments = this.documents.length === 0;
      },
      error: (err) => {
        this.loading = false

        console.error('❌ فشل تحميل الوثائق:', err);
        this.documents = [];
        this.noDocuments = true;
      }
    });
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'Pending': return 'قيد المعالجة';
      case 'Active': return 'فعال';
      case 'Expired': return 'منتهي';
      case 'Canceled': return 'ملغى';
      case 'Suspended': return 'معلق';
      default: return 'غير معروف';
    }
  }

  requestCompensation(documentId: number): void {
    this.router.navigate(['/addcompensation'], { queryParams: { docId: documentId } });
  }

  downloadReceipt(docId: number): void {

    this.insuranceService.downloadInsurancePDF(docId).subscribe({
      next: (response: Blob) => {
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `وثيقة_${docId}.pdf`;
        link.click();
        URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.error('❌ فشل تحميل الوثيقة:', err);
        alert('حدث خطأ أثناء تحميل الوثيقة، يرجى المحاولة لاحقاً.');
      }
    });
  }
  ngOnInit(): void {
    this.loadDocuments();
  }
}
