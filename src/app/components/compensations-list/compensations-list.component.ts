import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CarInsuranceFormService } from 'src/app/services/car-insurance-form.service';

@Component({
  selector: 'app-compensations-list',
  templateUrl: './compensations-list.component.html',
  styleUrls: ['./compensations-list.component.scss']
})
export class CompensationsListComponent implements OnInit {
  compensations: any[] = [];
  loading: boolean = false;

  constructor(
    private router: Router,
    private carFormService: CarInsuranceFormService
  ) { }

  ngOnInit(): void {
    this.loadCompensations();
  }

  loadCompensations(): void {
    this.loading = true
    this.carFormService.getUserClaims().subscribe({
      next: (res) => {
        this.loading = false
        this.compensations = res.data || [];

        if (this.compensations.length === 0) {
          this.router.navigate(['/nocompensations']);
        }
      },
      error: (err) => {
        this.loading = false
        console.error('❌ فشل تحميل التعويضات:', err);
        this.router.navigate(['/nocompensations']);
      }
    });
  }

  getStatusText(status: number): string {
    switch (status) {
      case 0: return 'Pending ';
      case 1: return 'Confirmed';
      case 2: return 'UnderReview';
      case 3: return 'Responded';
      case 4: return 'Compensated';
      default: return 'unknown';
    }
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  }

  downloadReceipt(claimId: number): void {
    this.carFormService.downloadReceiptPDF(claimId).subscribe({
      next: (response: Blob) => {
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Claim_${claimId}.pdf`;
        link.click();
        URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.error('❌ فشل تحميل الإيصال:', err);
      }
    });
  }
}
