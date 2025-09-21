import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { environment } from 'src/environments/environments';

interface Step {
  title: string;
  date: string;
  changedBy?: string;
}

interface Claim {
  id: number;
  userId: string;
  accidentDate: string;
  latitude?: number;
  longitude?: number;
  description: string;
  status: number;
  createdAt: string;
  images: any[];
  steps: Step[];
}

@Component({
  selector: 'app-order-tracking',
  templateUrl: './order-tracking.component.html',
  styleUrls: ['./order-tracking.component.scss']
})
export class OrderTrackingComponent implements OnInit {
  claim: Claim | null = null;
  loading: boolean = true;

  statusMap: { [key: number]: string } = {
    0: 'قيد الانتظار',
    1: 'تم التأكيد',
    2: 'تم المراجعة',
    3: 'تم إرسال الرد',
    4: 'تم التعويض'
  };

  stepTitles: { [key: string]: string } = {
    '0': 'تم تقديم الطلب',
    '1': 'تم التأكيد',
    '2': 'تم المراجعة',
    '3': 'تم إرسال الرد',
    '4': 'تم التعويض'
  };

  configGet = {
    headers: new HttpHeaders().set("ngrok-skip-browser-warning", "true")
  };

  BaseUrl = environment.apiUrl;

  constructor(private http: HttpClient, private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.fetchClaim(id);
    } else {
      console.error('معرف الطلب غير موجود في الرابط');
      this.loading = false;
    }
  }

  fetchClaim(id: string) {
    const url = `${this.BaseUrl}Claims/get-by-id/${id}`;
    this.http.get<any>(url, this.configGet).subscribe({
      next: (res) => {
        console.log('Response:', res);
        if (res?.data) {
          this.claim = res.data;
          if (this.claim?.steps) {
            this.claim.steps.sort(
              (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
            );
          }
        } else {
          this.claim = null;
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('فشل في تحميل بيانات المطالبة:', err);
        this.loading = false;
        this.claim = null;
      }
    });
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric'
    };
    return new Date(dateStr).toLocaleDateString('ar-EG', options);
  }

  getStatusLabel(): string {
    if (!this.claim) return '';
    return this.statusMap[this.claim.status] || 'غير معروف';
  }
}
