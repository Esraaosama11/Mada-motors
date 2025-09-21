import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environments';

@Injectable({
  providedIn: 'root'
})
export class CarInsuranceFormService {
  private readonly configGet = {
    headers: new HttpHeaders().set('ngrok-skip-browser-warning', 'true')
  };

  private formData: Record<string, any> = {
    userId: '',
    brand: '',
    model: '',
    category: '',
    yearOfManufacture: '',
    engineType: '',
    carPrice: '',
    literCapacity: '',
    issueDate: '',
    expiryDate: '',
    licenseNumber: '',
    fullName: '',
    nationalId: '',
    carOffer: '',
    purchaseInvoiceImage: null,
    drivingLicenseImage: null,
    frontImageNationalId: null,
    backImageNationalId: null
  };

  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  setField(key: string, value: any): void {
    this.formData[key] = value;
  }

  getFormData(): Record<string, any> {
    return this.formData;
  }

  reset(): void {
    Object.keys(this.formData).forEach(key => {
      this.formData[key] = typeof this.formData[key] === 'string' ? '' : null;
    });
  }

  submitForm(formData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}CarInsurance/AddUserCarInsurance`, formData);
  }

  getUserCarOffers(price: any): Observable<any> {
    return this.http.get(`${this.baseUrl}CarInsurance/GetUserCarOffers/${price}`, this.configGet);
  }

  createClaim(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}Claims/create`, formData, this.configGet);
  }

  createComplaint(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}Complaint/CreateComplaint`, payload, {
      ...this.configGet,
      responseType: 'text'
    });
  }

  getAllCarBrands(): Observable<any> {
    return this.http.get(`${this.baseUrl}CarInsurance/GetAllCarBrands`, this.configGet);
  }

  getAllCarModels(brandId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}CarInsurance/GetAllCarModels/${brandId}`, this.configGet);
  }

  getUserClaims(): Observable<{ data: any[] }> {
    return this.http.get<{ data: any[] }>(`${this.baseUrl}Claims/my-claims`, {
      headers: this.configGet.headers
    });
  }

  downloadReceiptPDF(claimId: number): Observable<Blob> {
    return this.http.get(`${this.baseUrl}Claims/${claimId}/receipt-pdf`, {
      headers: this.configGet.headers,
      responseType: 'blob'
    });
  }
  getMyComplaints(): Observable<{ data: any[] }> {
  return this.http.get<{ data: any[] }>(this.baseUrl + 'Complaint/GetMyComplaints', {
    headers: this.configGet.headers
  });
}

downloadComplaintPdf(complaintId: number): Observable<Blob> {
  return this.http.get(this.baseUrl + `Complaint/DownloadComplaintPdf/${complaintId}`, {
    headers: this.configGet.headers,
    responseType: 'blob'
  });
}
getUserCarInsurance(): Observable<{ data: any[] }> {
  return this.http.get<{ data: any[] }>(
    `${this.baseUrl}CarInsurance/GetUserCarInsurance`,
    this.configGet
  );
}

downloadInsurancePDF(docId: number): Observable<Blob> {
  return this.http.get(`${this.baseUrl}CarInsurance/DownloadInsurancePdf/${docId}`, {
    headers: this.configGet.headers,
    responseType: 'blob'
  });
}

}
