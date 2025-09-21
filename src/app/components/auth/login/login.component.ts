import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  submitted = false;
  isClicked: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      identifier: ['', [Validators.required]],
      password: ['', [Validators.required]],
      remember: [false]
    });
  }

  onSubmit(): void {
    this.isClicked = true;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.toastr.warning('يرجى ملء جميع الحقول بشكل صحيح.', '⚠️ تنبيه');
      this.isClicked = false;
      return;
    }

    this.authService.login(this.loginForm.value).subscribe({
      next: (response) => {
        this.isClicked = false;

        if (response.data?.token) {
          localStorage.setItem('token', response.data.token);
          console.log('Token saved to localStorage:', response.data.token);
        } else {
          console.warn('No token found in response.data!');
        }

        if (response.data?.refreshToken) {
          localStorage.setItem('refreshToken', response.data.refreshToken);
          console.log('Refresh token saved to localStorage:', response.data.refreshToken);
        }

        this.toastr.success('تم تسجيل الدخول بنجاح! مرحباً بك.', ' نجاح');
        this.router.navigate(['/mainpage']);
      },

      error: (error) => {
        this.isClicked = false;
        const msg = error?.error?.message?.toLowerCase() || '';

        if (msg.includes('email not found') || msg.includes('email')) {
          this.toastr.error('البريد الإلكتروني غير صحيح', ' خطأ');
        } else if (msg.includes('incorrect password') || msg.includes('password')) {
          this.toastr.error('كلمة المرور غير صحيحة.', ' خطأ');
        } else if (msg.includes('invalid') || msg.includes('credentials')) {
          this.toastr.error('بيانات الدخول غير صحيحة.', ' خطأ');
        } else {
          this.toastr.error('حدث خطأ غير متوقع أثناء تسجيل الدخول. حاول مرة أخرى.', ' خطأ');
        }
      }
    });
  }
}
