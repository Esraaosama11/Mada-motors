import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CarInsuranceFormService } from 'src/app/services/car-insurance-form.service';

@Component({
  selector: 'app-complaints',
  templateUrl: './complaints.component.html',
  styleUrls: ['./complaints.component.scss']
})
export class ComplaintsComponent implements OnInit {
  complaints: any[] = [];
  noComplaints = false;
  loading: boolean = false;
  constructor(private router: Router, private complaintsService: CarInsuranceFormService) { }

  ngOnInit(): void {
    const newComplaint = localStorage.getItem('newComplaintAdded');

    if (newComplaint === 'true') {
      localStorage.removeItem('newComplaintAdded');
      setTimeout(() => this.loadComplaints(), 500);
    } else {
      this.loadComplaints();
    }
  }

  loadComplaints(): void {
     this.loading = true
    this.complaintsService.getMyComplaints().subscribe({
      next: (res) => {
         this.loading = false
        this.complaints = res.data || [];
        this.noComplaints = this.complaints.length === 0;

        if (this.noComplaints) {
          this.router.navigate(['/nocomplaints']);
        }
      },
      error: (err) => {
         this.loading = false
        console.error('❌ خطأ أثناء تحميل الشكاوى:', err);
        this.complaints = [];
        this.noComplaints = true;
        this.router.navigate(['/no-complaints']);
      }
    });
  }

  downloadComplaintPdf(complaintId: number): void {
    this.complaintsService.downloadComplaintPdf(complaintId).subscribe({
      next: (response: Blob) => {
        const file = new Blob([response], { type: 'application/pdf' });
        const url = URL.createObjectURL(file);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Complaint_${complaintId}.pdf`;
        link.click();
        URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.error('❌ فشل تحميل الشكوى:', err);
      }
    });
  }
}
