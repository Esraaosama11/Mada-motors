import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { environment } from 'src/environments/environments';

interface Step {
  title: string;
  date: string;
  changedBy?: string;
}

interface Complaint {
  complaintId: number;
  branch: string;
  serviceRequiredType: string;
  noPolicy: string;
  companyEntryTime: string;
  serviceDeliveryDate: string;
  complaintDetails: string;
  userId: string;
  complaintRequest: number;
  steps: Step[];
}

@Component({
  selector: 'app-ordertracking-complaints',
  templateUrl: './ordertracking-complaints.component.html',
  styleUrls: ['./ordertracking-complaints.component.scss']
})
export class OrdertrackingComplaintsComponent implements OnInit {
  complaint: Complaint | null = null;
  loading: boolean = true;

  statusMap: { [key: number]: string } = {
    0: 'قيد الانتظار',
    1: 'تحت المراجعة',
    3: 'مغلقة'
  };

  stepTitles: { [key: string]: string } = {
    '0': 'تم تقديم الشكوى',
    '1': 'قيد المراجعة',
    '3': 'تم التعامل معها',
    '4': 'تم الإغلاق'
  };

  configGet = {
    headers: new HttpHeaders().set("ngrok-skip-browser-warning", "true")
  };

  BaseUrl = environment.apiUrl;

  constructor(private http: HttpClient, private route: ActivatedRoute) {}

ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');
  if (id) {
    this.fetchComplaint(id);
  } else {
    console.error('معرف الشكوى غير موجود في الرابط');
    this.loading = false;
  }
}

  fetchComplaint(id: string) {
    const url = `${this.BaseUrl}Complaint/GetComplaintById/${id}`;
    this.http.get<any>(url, this.configGet).subscribe({
      next: (res) => {
        if (res?.data) {
          this.complaint = res.data;
          if (this.complaint?.steps) {
            this.complaint.steps.sort(
              (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
            );
          }
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('فشل تحميل بيانات الشكوى:', err);
        this.loading = false;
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
    if (!this.complaint) return '';
    return this.statusMap[this.complaint.complaintRequest] || 'غير معروف';
  }

  getStepTitle(title: string): string {
    return this.stepTitles[title] || `خطوة ${title}`;
  }
}
