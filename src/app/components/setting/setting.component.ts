
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';
import { environment } from 'src/environments/environments';

declare var bootstrap: any;

@Component({
  selector: 'app-setting',
  templateUrl: './setting.component.html',
  styleUrls: ['./setting.component.scss']
})
export class SettingComponent implements OnInit {
  contactForm!: FormGroup;
  accountForm!: FormGroup;
  currentUser: any;
  private baseUrl = environment.apiUrl;

  constructor(private fb: FormBuilder, private _AuthService: AuthService) {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = token.split('.')[1];
        if (payload) {
          this.currentUser = JSON.parse(window.atob(payload));
        }
      } catch (error) {
        this.currentUser = null;
      }
    }
  }

  ngOnInit(): void {
    const userName = this.currentUser?.unique_name || this.currentUser?.name || '';
    const userEmail = this.currentUser?.email || '';
    const userPhone = this.currentUser?.phoneNumber || this.currentUser?.mobilephone || this.currentUser?.phone || '';
    this.contactForm = this.fb.group({
      name: [userName, Validators.required],
      subject: ['', Validators.required],
      message: ['', Validators.required]
    });

    this.accountForm = this.fb.group({
      name: [userName, [Validators.required, Validators.minLength(3)]],
      email: [userEmail, [Validators.required, Validators.email]],
      phoneNumber: [userPhone, Validators.required]
    });
  }

  submitForm(): void {
    if (this.contactForm.invalid) {
      alert('من فضلك املا جميع الحقول');
      return;
    }

    const requestData = {
      name: this.contactForm.value.name,
      title: this.contactForm.value.subject,
      content: this.contactForm.value.message,
      userId: this.currentUser?.nameid || this.currentUser?.id || '123'
    };

    this._AuthService.UpdateUserProfile(requestData)
      .subscribe({
        next: () => {
          alert('سيتم التواصل معك لاحقًا');
          this.contactForm.reset({ name: this.currentUser?.unique_name || this.currentUser?.name || '' });

          const modalEl = document.getElementById('contactModal');
          if (modalEl) {
            const modalInstance = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
            modalInstance.hide();
          }
        },
        error: (err) => {
          console.error('API Error:', err);
          alert('حدث خطأ أثناء الإرسال، حاول مرة أخرى.');
        }
      });
  }

  updateProfile(): void {
    if (this.accountForm.invalid) {
      alert('من فضلك املا جميع الحقول');
      return;
    }

    const updateData = {
      name: this.accountForm.value.name,
      email: this.accountForm.value.email,
      phoneNumber: this.accountForm.value.phoneNumber
    };

    this._AuthService.UpdateUserProfile(updateData).subscribe({
      next: (res) => {
        console.log('Profile updated:', res);
        alert('تم تحديث البيانات بنجاح');
      },
      error: (err) => {
        console.error('Error updating profile:', err);
        alert('حدث خطأ أثناء تحديث البيانات');
      }
    });
  }
}
